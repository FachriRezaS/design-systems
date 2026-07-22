import axios, { type AxiosError, type InternalAxiosRequestConfig, type AxiosHeaders } from 'axios';
import { parseAxiosError } from './error-handler';
import type { HttpClient, HttpClientConfig, RetryConfig } from './types';

interface ConfigWithRetry extends InternalAxiosRequestConfig {
  _isRetrying?: boolean;
}

function applyAuthHeader(
  headers: AxiosHeaders,
  token: string,
  strategy: 'bearer' | 'token' | 'custom-header',
  customHeader?: string
) {
  switch (strategy) {
    case 'bearer':
      headers.set('Authorization', `Bearer ${token}`);
      break;
    case 'token':
      headers.set('Authorization', `Token ${token}`);
      break;
    case 'custom-header':
      if (customHeader) headers.set(customHeader, token);
      break;
  }
}

export function createHttpClient(config: HttpClientConfig): HttpClient {
  const logger = (msg: string) => {
    if (config.enableLogs) (config.logFn ?? console.info)(msg);
  };

  const client = axios.create({
    baseURL: config.baseURL,
    timeout: config.timeoutMs ?? 30000,
    withCredentials: config.allowCredentials ?? false,
    headers: {
      'Content-Type': 'application/json',
      ...config.defaultHeaders,
    },
    ...(config.statusValidator && { validateStatus: config.statusValidator }),
    ...(config.requestTransformer && { transformRequest: config.requestTransformer }),
    ...(config.responseTransformer && { transformResponse: config.responseTransformer }),
  });

  // Request Interceptor: Auth & Logging
  const reqInterceptor = client.interceptors.request.use(
    async (cfg: InternalAxiosRequestConfig) => {
      if (config.fetchToken) {
        const token = await config.fetchToken();
        if (token) {
          applyAuthHeader(
            cfg.headers,
            token,
            config.tokenStrategy ?? 'bearer',
            config.customTokenHeader
          );
        }
      }
      logger(`[HTTP Request] ${cfg.method?.toUpperCase()} ${cfg.baseURL ?? ''}${cfg.url}`);
      return cfg;
    },
    (err: unknown) => Promise.reject(err)
  );

  let activeRefreshTask: Promise<string | null> | null = null;

  // Response Interceptor: Error parsing & Auto Retry
  const resInterceptor = client.interceptors.response.use(
    (res) => res,
    async (err: AxiosError) => {
      const appError = parseAxiosError(err);

      // Handle 401 Unauthorized
      if (err.response?.status === 401 && err.config) {
        const retryCfg = err.config as ConfigWithRetry;

        if (config.onTokenExpired && !retryCfg._isRetrying) {
          retryCfg._isRetrying = true;

          const isInitiator = activeRefreshTask === null;
          const currentTask = (activeRefreshTask ??= config.onTokenExpired());

          try {
            const newToken = await currentTask;

            if (newToken) {
              applyAuthHeader(
                retryCfg.headers,
                newToken,
                config.tokenStrategy ?? 'bearer',
                config.customTokenHeader
              );
              config.onRetryAttempt?.(1, retryCfg);
              return client.request(retryCfg);
            }

            if (isInitiator) config.onSessionLost?.();
          } catch {
            if (isInitiator) config.onSessionLost?.();
          } finally {
            if (activeRefreshTask === currentTask) activeRefreshTask = null;
          }
        } else {
          config.onSessionLost?.();
        }
      }

      // Bubble up custom error
      config.onUnrecoverableError?.(appError);
      return Promise.reject(appError);
    }
  );

  // Expose the configured instance along with a cleanup method
  return Object.assign(client, {
    destroyInterceptors: () => {
      client.interceptors.request.eject(reqInterceptor);
      client.interceptors.response.eject(resInterceptor);
    }
  });
}

// -----------------------------------------
// Cancellation Wrapper
// -----------------------------------------
export function createRequestSignal() {
  const controller = new AbortController();
  return {
    signal: controller.signal,
    cancel: () => controller.abort(),
  };
}
