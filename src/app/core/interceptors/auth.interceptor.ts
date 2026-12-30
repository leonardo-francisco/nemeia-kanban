import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';

import { TokenService } from '../services/token.service';
import { environment } from '../../../environments/environment';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const tokenService = inject(TokenService);
  const token = tokenService.getAccessToken();

  const apiUrl = environment.apiUrl.replace(/\/+$/, '');

  const isApiRequest =
    req.url === apiUrl ||
    req.url.startsWith(`${apiUrl}/`);

  const isPublicEndpoint = [
    `${apiUrl}/auth/login`,
    `${apiUrl}/auth/register`,
    `${apiUrl}/auth/refresh`
  ].includes(req.url.split('?')[0]);

  if (!token || !isApiRequest || isPublicEndpoint) {
    return next(req);
  }

  const authRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(authRequest);
};
