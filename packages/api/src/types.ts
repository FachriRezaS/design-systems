import type { AxiosError, AxiosHeaders, AxiosInstance, AxiosRequestConfig } from 'axios';

// -----------------------------------------
// Auth & Tokens
// -----------------------------------------
export type TokenStrategy = 'bearer' | 'token' | 'custom-header';

// -----------------------------------------
// Server Response Definitions
// -----------------------------------------
export interface ServerErrorDetail {
  code: string;
  message: string;
}

export interface ServerResponse<T> {
  success: boolean;
  data: T;
  error?: ServerErrorDetail | null;
}

export interface PagedResult<T> {
  nextPage: string | null;
  prevPage: string | null;
  totalCount: number;
  items: T[];
}

export interface FieldValidationError {
  path: (string | number)[];
  message: string;
  type: string;
}

// -----------------------------------------
// Client Configuration
// -----------------------------------------
export interface RetryConfig {
  url?: string;
  method?: string;
  baseURL?: string;
  headers: AxiosHeaders;
  data?: unknown;
}

export interface HttpClientConfig {
  baseURL: string;
  timeoutMs?: number;

  // Authorization Handling
  fetchToken?: () => string | null | Promise<string | null>;
  tokenStrategy?: TokenStrategy;
  customTokenHeader?: string;
  allowCredentials?: boolean;

  // Refresh Logic
  onTokenExpired?: () => Promise<string | null>;
  onRetryAttempt?: (attemptCount: number, config: RetryConfig) => void;
  
  // Error Callbacks
  onUnrecoverableError?: (error: AppError) => void;
  onSessionLost?: () => void; // Triggered when refresh fails or is absent

  // Debugging & Hooks
  enableLogs?: boolean;
  logFn?: (msg: string) => void;

  // Axios Overrides
  statusValidator?: (status: number) => boolean;
  defaultHeaders?: Record<string, string>;
  requestTransformer?: AxiosRequestConfig['transformRequest'];
  responseTransformer?: AxiosRequestConfig['transformResponse'];
}

// -----------------------------------------
// Client Interface
// -----------------------------------------
export type HttpClient = AxiosInstance & {
  destroyInterceptors: () => void;
};

// -----------------------------------------
// Structured Error
// -----------------------------------------
export interface AppError {
  rawMessage: string;
  displayMessage: string;
  statusCode?: number;
  errorCode?: string;
  responseData?: unknown;
  
  // Flags
  networkIssue: boolean;
  cancelled: boolean;
  timeout: boolean;
  
  // Payload
  fieldErrors?: FieldValidationError[];
  sourceError?: AxiosError;
}
