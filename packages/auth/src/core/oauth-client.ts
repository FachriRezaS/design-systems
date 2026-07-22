import type { AuthConfig, OAuthEndpoints, TokenResponse, UserInfo } from './types';

const DEFAULT_ENDPOINTS: OAuthEndpoints = {
  authorize: '/oauth/authorize',
  token: '/oauth/token',
  userinfo: '/oauth/userinfo',
  revoke: '/oauth/revoke',
  logout: '/oauth/logout',
};

export class OAuthClient {
  private readonly config: AuthConfig;
  private readonly endpoints: OAuthEndpoints;

  constructor(config: AuthConfig) {
    this.config = config;
    this.endpoints = { ...DEFAULT_ENDPOINTS, ...config.endpoints };
  }

  /**
   * Builds the Authorization URL to redirect the user to.
   */
  buildAuthorizeUrl(state: string, codeChallenge: string): string {
    const url = new URL(this.endpoints.authorize, this.config.issuerUrl);
    
    url.searchParams.set('client_id', this.config.clientId);
    url.searchParams.set('redirect_uri', this.config.redirectUri);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('scope', this.config.scope || 'openid profile email');
    url.searchParams.set('state', state);
    url.searchParams.set('code_challenge', codeChallenge);
    url.searchParams.set('code_challenge_method', 'S256');

    return url.toString().replace(/\+/g, '%20');
  }

  /**
   * Exchange the authorization code for tokens.
   */
  async exchangeCodeForTokens(code: string, codeVerifier: string): Promise<TokenResponse> {
    const body = new URLSearchParams({
      grant_type: 'authorization_code',
      redirect_uri: this.config.redirectUri,
      client_id: this.config.clientId,
      code,
      code_verifier: codeVerifier,
    });

    if (this.config.clientSecret) {
      body.set('client_secret', this.config.clientSecret);
    }

    const response = await fetch(new URL(this.endpoints.token, this.config.issuerUrl).toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Token exchange failed: ${response.status} ${text}`);
    }

    return (await response.json()) as TokenResponse;
  }

  /**
   * Refreshes the access token using a refresh token.
   */
  async refreshToken(refreshToken: string): Promise<TokenResponse> {
    const body = new URLSearchParams({
      grant_type: 'refresh_token',
      client_id: this.config.clientId,
      refresh_token: refreshToken,
    });

    if (this.config.clientSecret) {
      body.set('client_secret', this.config.clientSecret);
    }

    const response = await fetch(new URL(this.endpoints.token, this.config.issuerUrl).toString(), {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Token refresh failed: ${response.status} ${text}`);
    }

    return (await response.json()) as TokenResponse;
  }

  /**
   * Fetch User Profile Information using Access Token
   */
  async getUserInfo(accessToken: string): Promise<UserInfo> {
    const response = await fetch(new URL(this.endpoints.userinfo, this.config.issuerUrl).toString(), {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to fetch userinfo: ${response.status} ${text}`);
    }

    return (await response.json()) as UserInfo;
  }

  /**
   * Generate Logout URL
   */
  getLogoutUrl(nextUrl?: string): string {
    const url = new URL(this.endpoints.logout, this.config.issuerUrl);
    if (nextUrl) url.searchParams.set('next', nextUrl);
    return url.toString();
  }
}
