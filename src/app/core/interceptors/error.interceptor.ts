import { inject } from '@angular/core';
import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { NotificationService } from '../services/notification.service';
import { environment } from '../../../environments/environment';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const notificationService = inject(NotificationService);

  const apiUrl = environment.apiUrl.replace(/\/+$/, '');

  const isApiRequest =
    req.url === apiUrl ||
    req.url.startsWith(`${apiUrl}/`);

  const isAuthRequest =
    req.url.startsWith(`${apiUrl}/auth/`);

  return next(req).pipe(

    catchError((error: HttpErrorResponse) => {

      if (!isApiRequest) {
        return throwError(() => error);
      }

      let message = 'Ocorreu um erro inesperado.';

      switch (error.status) {

        case 0:
          message = 'Não foi possível conectar ao servidor.';
          break;

        case 400:
          message = 'Os dados informados são inválidos.';
          break;

        case 401:
          if (isAuthRequest) {
            message = 'Credenciais inválidas ou autenticação expirada.';
          } else {
            message = 'Sua sessão expirou. Faça login novamente.';
            authService.logout();
          }
          break;

        case 403:
          message = 'Você não possui permissão para esta operação.';
          break;

        case 404:
          message = 'O recurso solicitado não foi encontrado.';
          break;

        case 409:
          message = 'Conflito ao executar a operação.';
          break;

        case 422:
          message = 'Não foi possível processar os dados informados.';
          break;

        case 429:
          message = 'Muitas requisições. Tente novamente mais tarde.';
          break;

        case 500:
          message = 'Ocorreu um erro interno no servidor.';
          break;

        case 503:
          message = 'O serviço está temporariamente indisponível.';
          break;

        default:
          break;
      }

      notificationService.error(message);

      return throwError(() => error);
    })
  );
};
