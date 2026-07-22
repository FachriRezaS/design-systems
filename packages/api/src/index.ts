// Main Client
export { createHttpClient, createRequestSignal } from './http-client';

// Error Handling
export { getFriendlyErrorMessage, parseAxiosError } from './error-handler';

// Types
export type {
  HttpClient,
  HttpClientConfig,
  RetryConfig,
  AppError,
  ServerErrorDetail,
  ServerResponse,
  PagedResult,
  FieldValidationError,
  TokenStrategy,
} from './types';

// Re-exports from Axios for convenience
export {
  isAxiosError,
  isCancel,
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
} from 'axios';
