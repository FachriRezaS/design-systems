import { isCancel } from 'axios';
import type { AxiosError } from 'axios';
import type { AppError, FieldValidationError, ServerErrorDetail } from './types';

// -----------------------------------------
// Status Code Translations
// -----------------------------------------
const HTTP_MESSAGES: Record<number, string> = {
  400: 'Permintaan tidak valid. Mohon periksa kembali data Anda.',
  401: 'Sesi Anda telah berakhir. Silakan masuk kembali.',
  403: 'Anda tidak memiliki akses untuk melakukan tindakan ini.',
  404: 'Data atau halaman yang Anda cari tidak ditemukan.',
  408: 'Koneksi terputus karena terlalu lama. Silakan coba lagi.',
  409: 'Terjadi konflik data (mungkin sudah diperbarui oleh orang lain).',
  422: 'Validasi gagal. Terdapat isian yang tidak sesuai.',
  429: 'Anda mengirim terlalu banyak permintaan. Harap tunggu sebentar.',
  500: 'Terjadi masalah pada server kami. Tim kami sedang menanganinya.',
  502: 'Gateway bermasalah. Server tujuan tidak memberikan respons.',
  503: 'Layanan saat ini sedang dalam perbaikan atau tidak tersedia.',
  504: 'Server tidak merespons tepat waktu (Gateway Timeout).',
};

const DEFAULT_ERROR_MSG = 'Terjadi kesalahan tak terduga. Harap coba lagi nanti.';
const OFFLINE_MSG = 'Tidak dapat terhubung ke server. Periksa koneksi internet Anda.';
const TIMEOUT_MSG = 'Waktu koneksi habis. Pastikan koneksi stabil dan coba lagi.';
const ABORT_MSG = 'Permintaan dibatalkan.';

export function getFriendlyErrorMessage(status: number): string {
  return HTTP_MESSAGES[status] ?? DEFAULT_ERROR_MSG;
}

// -----------------------------------------
// Parser Logic
// -----------------------------------------
const TIMEOUT_FLAGS = new Set(['ECONNABORTED', 'ETIMEDOUT']);
const NETWORK_FLAGS = new Set(['ERR_NETWORK', 'ERR_INTERNET_DISCONNECTED']);

export function parseAxiosError(err: AxiosError): AppError {
  const cancelled = isCancel(err) || err.code === 'ERR_CANCELED';
  const timeout = !cancelled && TIMEOUT_FLAGS.has(err.code ?? '');
  const networkIssue =
    !cancelled &&
    (NETWORK_FLAGS.has(err.code ?? '') || (!err.response && !!err.request && !timeout));

  const status = err.response?.status;
  const payload = err.response?.data as Record<string, unknown> | undefined;

  let displayMessage: string;
  let rawMessage = err.message;
  let errorCode: string | undefined = err.code;
  let fieldErrors: FieldValidationError[] | undefined;

  if (cancelled) {
    displayMessage = ABORT_MSG;
  } else if (timeout) {
    displayMessage = TIMEOUT_MSG;
  } else if (networkIssue) {
    displayMessage = OFFLINE_MSG;
  } else if (status !== undefined) {
    // Check for 422 standard validation array (e.g. FastAPI / Laravel)
    if (status === 422 && Array.isArray(payload?.['detail'])) {
      fieldErrors = payload?.['detail'] as FieldValidationError[];
    }

    // Check if backend provides a structured envelope message
    const serverPayload = payload?.['error'] as ServerErrorDetail | null | undefined;
    if (serverPayload?.message) {
      displayMessage = serverPayload.message;
      rawMessage = serverPayload.message;
      if (serverPayload.code) errorCode = serverPayload.code;
    } else {
      displayMessage = getFriendlyErrorMessage(status);
    }
  } else {
    displayMessage = DEFAULT_ERROR_MSG;
  }

  return {
    rawMessage,
    displayMessage,
    statusCode: status,
    errorCode,
    responseData: err.response?.data,
    cancelled,
    networkIssue,
    timeout,
    fieldErrors,
    sourceError: err,
  };
}
