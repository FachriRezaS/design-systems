import { useCallback, useEffect, useState } from 'react';
import { OAuthClient } from '../core/oauth-client';
import { sessionStore } from '../session/cookie-store';

export interface UseAuthOptions {
  client: OAuthClient;
  tokenCookieName?: string;
}

/**
 * Universal React Hook for Auth State Management.
 */
export function useAuth({ client, tokenCookieName = 'auth_token' }: UseAuthOptions) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Basic check if token exists
    const token = sessionStore.get(tokenCookieName);
    setIsAuthenticated(!!token);
    setIsLoading(false);
  }, [tokenCookieName]);

  const login = useCallback((state: string, codeChallenge: string) => {
    // Redirects browser to OAuth login page
    window.location.href = client.buildAuthorizeUrl(state, codeChallenge);
  }, [client]);

  const logout = useCallback((nextUrl?: string) => {
    sessionStore.remove(tokenCookieName);
    setIsAuthenticated(false);
    window.location.href = client.getLogoutUrl(nextUrl);
  }, [client, tokenCookieName]);

  const saveToken = useCallback((token: string, maxAge?: number) => {
    sessionStore.set(tokenCookieName, token, { maxAge });
    setIsAuthenticated(true);
  }, [tokenCookieName]);

  return {
    isAuthenticated,
    isLoading,
    login,
    logout,
    saveToken,
  };
}
