import { Injectable } from '@angular/core';
import { delay, Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})

export class Auth {

  login(email: string, password: string): Observable<{ token: string } | null> {

  if (email.endsWith('@gmail.com') && password.length >= 6) {
    return of({ token: 'mock-token' }).pipe(
      delay(1000),
      tap(res => {
        localStorage.setItem('token', res.token);
      })
    );
  }

  return of(null).pipe(delay(1000));
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }

  getToken() {
    return localStorage.getItem('token');
  }
}

  

