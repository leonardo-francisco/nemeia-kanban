import {
  Injectable,
  inject,
  signal,
  computed
} from '@angular/core';

import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

import {
  User,
  Login,
  Register,
  AuthResponse
} from '../models';

import { TokenService } from './token.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly tokenService = inject(TokenService);

  private readonly apiUrl = `${environment.apiUrl}/auth`;
  private readonly USER_KEY = 'nemeia.current_user';

  private readonly currentUserSignal = signal<User | null>(
    this.loadStoredUser()
  );

  readonly currentUser = this.currentUserSignal.asReadonly();

  readonly userName = computed(() =>
    this.currentUserSignal()?.fullName ?? ''
  );

  readonly userEmail = computed(() =>
    this.currentUserSignal()?.email ?? ''
  );

  readonly userInitials = computed(() => {

    const name = this.currentUserSignal()?.fullName.trim();

    if (!name) {
      return '';
    }

    return name
      .split(/\s+/)
      .slice(0, 2)
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase();
  });

  login(request: Login): Observable<AuthResponse> {

    return this.http
      .post<AuthResponse>(`${this.apiUrl}/login`, request)
      .pipe(
        tap(response =>
          this.handleAuthentication(
            response,
            request.rememberMe
          )
        )
      );
  }

  register(request: Register): Observable<AuthResponse> {

    return this.http
      .post<AuthResponse>(`${this.apiUrl}/register`, request)
      .pipe(
        tap(response =>
          this.handleAuthentication(response, false)
        )
      );
  }

  logout(): void {

    this.tokenService.clearTokens();

    localStorage.removeItem(this.USER_KEY);
    sessionStorage.removeItem(this.USER_KEY);

    this.currentUserSignal.set(null);

    void this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return this.tokenService.isTokenValid();
  }

  getCurrentUser(): User | null {
    return this.isAuthenticated()
      ? this.currentUserSignal()
      : null;
  }

  private handleAuthentication(
    response: AuthResponse,
    rememberMe: boolean
  ): void {

    this.tokenService.setTokens(
      response.accessToken,
      response.refreshToken,
      rememberMe
    );

    localStorage.removeItem(this.USER_KEY);
    sessionStorage.removeItem(this.USER_KEY);

    const storage = rememberMe
      ? localStorage
      : sessionStorage;

    storage.setItem(
      this.USER_KEY,
      JSON.stringify(response.user)
    );

    this.currentUserSignal.set(response.user);
  }

  private loadStoredUser(): User | null {

    if (!this.tokenService.isTokenValid()) {
      return null;
    }

    const storedUser =
      localStorage.getItem(this.USER_KEY)
      ?? sessionStorage.getItem(this.USER_KEY);

    if (!storedUser) {
      return null;
    }

    try {
      return JSON.parse(storedUser) as User;
    } catch {
      return null;
    }
  }
}
