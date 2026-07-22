import type { CookieConfig } from '../core/types';

/**
 * Universal (Browser-only) minimal cookie manager.
 * Note: If using in Next.js/Remix SSR, this must only run on the client side.
 */
export class CookieStore {
  private config: CookieConfig;

  constructor(config: CookieConfig = {}) {
    this.config = {
      path: '/',
      secure: typeof window !== 'undefined' && window.location.protocol === 'https:',
      sameSite: 'lax',
      ...config,
    };
  }

  set(name: string, value: string, customConfig?: CookieConfig): void {
    if (typeof document === 'undefined') return;

    const mergedConfig = { ...this.config, ...customConfig };
    let cookieString = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`;

    if (mergedConfig.maxAge !== undefined) {
      cookieString += `; max-age=${mergedConfig.maxAge}`;
    }
    if (mergedConfig.path) {
      cookieString += `; path=${mergedConfig.path}`;
    }
    if (mergedConfig.domain) {
      cookieString += `; domain=${mergedConfig.domain}`;
    }
    if (mergedConfig.secure) {
      cookieString += `; secure`;
    }
    if (mergedConfig.sameSite) {
      cookieString += `; samesite=${mergedConfig.sameSite}`;
    }

    document.cookie = cookieString;
  }

  get(name: string): string | null {
    if (typeof document === 'undefined') return null;

    const nameEq = encodeURIComponent(name) + '=';
    const parts = document.cookie.split(';');

    for (let i = 0; i < parts.length; i++) {
      let c = parts[i];
      while (c.charAt(0) === ' ') c = c.substring(1, c.length);
      if (c.indexOf(nameEq) === 0) {
        return decodeURIComponent(c.substring(nameEq.length, c.length));
      }
    }
    return null;
  }

  remove(name: string, customConfig?: CookieConfig): void {
    if (typeof document === 'undefined') return;
    this.set(name, '', { ...customConfig, maxAge: -1 });
  }
}

// Default global instance for convenience
export const sessionStore = new CookieStore();
