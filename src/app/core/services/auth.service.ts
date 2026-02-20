import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';
import { User, LoginCredentials, RegisterData, AuthResponse } from '../models';
import { MOCK_USERS, DEFAULT_USER } from '../../mock-data';

const STORAGE_KEY = 'mlice_auth_token';
const USER_KEY = 'mlice_user';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false);

  currentUser$ = this.currentUserSubject.asObservable();
  isAuthenticated$ = this.isAuthenticatedSubject.asObservable();

  constructor() {
    this.loadStoredUser();
  }

  private loadStoredUser(): void {
    const storedUser = localStorage.getItem(USER_KEY);
    const token = localStorage.getItem(STORAGE_KEY);
    
    if (storedUser && token) {
      try {
        const user = JSON.parse(storedUser) as User;
        this.currentUserSubject.next(user);
        this.isAuthenticatedSubject.next(true);
      } catch {
        this.clearStorage();
      }
    }
  }

  private clearStorage(): void {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(STORAGE_KEY);
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    const user = MOCK_USERS.find(u => u.email === credentials.email);
    
    if (user && credentials.password === 'password123') {
      const token = this.generateToken();
      const response: AuthResponse = { user, token };
      
      return of(response).pipe(
        delay(800),
        tap(res => {
          localStorage.setItem(STORAGE_KEY, res.token);
          localStorage.setItem(USER_KEY, JSON.stringify(res.user));
          this.currentUserSubject.next(res.user);
          this.isAuthenticatedSubject.next(true);
        })
      );
    }
    
    return throwError(() => new Error('Email ou mot de passe incorrect'));
  }

  register(data: RegisterData): Observable<AuthResponse> {
    const existingUser = MOCK_USERS.find(u => u.email === data.email);
    
    if (existingUser) {
      return throwError(() => new Error('Cet email est déjà utilisé'));
    }
    
    const newUser: User = {
      ...DEFAULT_USER,
      id: this.generateId(),
      email: data.email,
      name: data.name,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const token = this.generateToken();
    const response: AuthResponse = { user: newUser, token };
    
    return of(response).pipe(
      delay(1000),
      tap(res => {
        localStorage.setItem(STORAGE_KEY, res.token);
        localStorage.setItem(USER_KEY, JSON.stringify(res.user));
        this.currentUserSubject.next(res.user);
        this.isAuthenticatedSubject.next(true);
      })
    );
  }

  logout(): Observable<void> {
    return of(undefined).pipe(
      delay(300),
      tap(() => {
        this.clearStorage();
        this.currentUserSubject.next(null);
        this.isAuthenticatedSubject.next(false);
      })
    );
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.getValue();
  }

  isLoggedIn(): boolean {
    return this.isAuthenticatedSubject.getValue();
  }

  getToken(): string | null {
    return localStorage.getItem(STORAGE_KEY);
  }

  updateCurrentUser(user: User): void {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  private generateToken(): string {
    return 'mlice_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  private generateId(): string {
    return 'user_' + Math.random().toString(36).substring(2, 9);
  }
}
