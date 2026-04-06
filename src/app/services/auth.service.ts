// src/app/services/auth.service.ts

import { Injectable } from '@angular/core'; // Makes this service injectable across the app
import { HttpClient } from '@angular/common/http'; // To make HTTP requests to backend API
import { Observable, of } from 'rxjs'; // Observable for async calls
import { tap } from 'rxjs/operators'; // tap operator to perform side effects
import { environment } from '../../../src/environments/environment'; // Environment variables (apiUrl)

@Injectable({
  providedIn: 'root' // Singleton service available throughout the app
})
export class AuthService {
  // Base URL for backend API, taken from environment.ts
  private apiUrl = environment.apiUrl; 

  // LocalStorage keys for token and role
  private tokenKey = 'auth_token'; 
  private roleKey = 'user_role';   

  constructor(private http: HttpClient) {} // Inject HttpClient to communicate with backend

  /**
   * LOGIN: Authenticate the user with username & password
   * @param credentials - Object containing username & password
   * @returns Observable of server response
   * 💡 Stores token and role in localStorage if successful
   */
  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login.php`, credentials).pipe(
      tap(res => {
        if (res.success) {
          // Store authentication token for session persistence
          localStorage.setItem(this.tokenKey, res.token);
          // Store user's role for role-based access control
          localStorage.setItem(this.roleKey, res.role);
        }
      })
    );
  }

  /**
   * REGISTER: Create a new user account
   * @param userData - Object containing username, password, and optional role
   * @returns Observable of server response
   * 💡 Typically used for admin or new user registration
   */
  register(userData: { username: string; password: string; role?: string }): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/register.php`, userData);
  }

  /**
   * LOGOUT: Clear authentication token and role
   * 💡 Removes user session from localStorage
   */
  logout(): void {
    localStorage.removeItem(this.tokenKey); // Remove token
    localStorage.removeItem(this.roleKey);  // Remove role
  }

  /**
   * isLoggedIn: Check if a user session exists
   * @returns boolean true if user is logged in, false otherwise
   */
  isLoggedIn(): boolean {
    return !!localStorage.getItem(this.tokenKey); // True if token exists
  }

  /**
   * getRole: Get current user's role
   * @returns string|null - user role or null if not logged in
   * 💡 Useful for role-based guards (e.g., admin vs standard user)
   */
  getRole(): string | null {
    return localStorage.getItem(this.roleKey); // Retrieve role from localStorage
  }
}