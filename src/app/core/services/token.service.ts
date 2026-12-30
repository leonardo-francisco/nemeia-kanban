import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TokenService {

  private readonly ACCESS_TOKEN_KEY = 'nemeia.access_token';
  private readonly REFRESH_TOKEN_KEY = 'nemeia.refresh_token';

  setTokens(
    accessToken: string,
    refreshToken?: string,
    rememberMe: boolean = false
  ): void {

    this.clearTokens();

    const storage = rememberMe
      ? localStorage
      : sessionStorage;

    storage.setItem(this.ACCESS_TOKEN_KEY, accessToken);

    if (refreshToken) {
      storage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
    }
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.ACCESS_TOKEN_KEY)
      ?? sessionStorage.getItem(this.ACCESS_TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY)
      ?? sessionStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  hasToken(): boolean {
    return !!this.getAccessToken();
  }

  isTokenExpired(): boolean {

    const token = this.getAccessToken();

    if (!token) {
      return true;
    }

    try {

      const payload = this.decodeToken(token);
      const expiration = payload['exp'];

      if (typeof expiration !== 'number') {
        return true;
      }

      return Date.now() >= expiration * 1000;

    } catch {
      return true;
    }
  }

  isTokenValid(): boolean {
    return this.hasToken() && !this.isTokenExpired();
  }

  getDecodedToken(): Record<string, unknown> | null {

    const token = this.getAccessToken();

    if (!token) {
      return null;
    }

    try {
      return this.decodeToken(token);
    } catch {
      return null;
    }
  }

  clearTokens(): void {

    localStorage.removeItem(this.ACCESS_TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);

    sessionStorage.removeItem(this.ACCESS_TOKEN_KEY);
    sessionStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  private decodeToken(token: string): Record<string, unknown> {

    const parts = token.split('.');

    if (parts.length !== 3) {
      throw new Error('Invalid JWT');
    }

    const base64 = parts[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const padded = base64.padEnd(
      Math.ceil(base64.length / 4) * 4,
      '='
    );

    const bytes = Uint8Array.from(
      atob(padded),
      char => char.charCodeAt(0)
    );

    return JSON.parse(
      new TextDecoder().decode(bytes)
    );
  }
}
