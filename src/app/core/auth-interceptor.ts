import { HttpInterceptorFn } from '@angular/common/http';
import { Loader } from '../shared/loader';
import { Auth } from '../features/auth/auth';
import { inject } from '@angular/core';
import { catchError, finalize, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const loaderService = inject(Loader);
  const authService = inject(Auth);

  loaderService.show();

  const token = authService.getToken();

  let modifiedRequest = req;

  if (token) {
    modifiedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  return next(modifiedRequest).pipe(

    catchError(error => {
      alert('Something went wrong!');
      return throwError(() => error);
    }),

    finalize(() => {
      loaderService.hide();
    })
  );
};





