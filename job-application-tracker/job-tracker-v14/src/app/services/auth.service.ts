import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private authUrl = 'http://localhost:8080/api/auth';
  private usersUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.authUrl}/login`, { username, password }).pipe(
      tap((res) => {
        localStorage.setItem('jt_token', res.token);
        localStorage.setItem('jt_username', res.username);
        localStorage.setItem('jt_role', res.role);
      })
    );
  }

  register(username: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.usersUrl}/register`, {
      username,
      password
    });
  }

  getToken(): string | null { return localStorage.getItem('jt_token'); }
  getUsername(): string { return localStorage.getItem('jt_username') || 'samaa'; }
  isLoggedIn(): boolean { return !!this.getToken(); }

  logout(): void {
    localStorage.removeItem('jt_token');
    localStorage.removeItem('jt_username');
    localStorage.removeItem('jt_role');
  }
}