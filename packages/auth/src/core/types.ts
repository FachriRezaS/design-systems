export interface OAuthEndpoints {
  authorize: string;
  token: string;
  userinfo: string;
  revoke: string;
  logout: string;
}

export interface AuthConfig {
  clientId: string;
  clientSecret?: string; // Only needed if backend requires it (usually omit for public clients like SPAs)
  redirectUri: string;
  issuerUrl: string;
  scope?: string;
  endpoints?: Partial<OAuthEndpoints>;
}

export interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  refresh_token?: string;
  id_token?: string;
  scope?: string;
}

export interface UserInfo {
  sub: string;
  email?: string;
  name?: string;
  picture?: string;
  [key: string]: unknown;
}

export interface CookieConfig {
  name?: string;
  path?: string;
  domain?: string;
  maxAge?: number;
  secure?: boolean;
  sameSite?: 'strict' | 'lax' | 'none';
}
