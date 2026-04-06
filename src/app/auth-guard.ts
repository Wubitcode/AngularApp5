// src/app/guards/auth-guard.ts

// Import Angular core decorator
import { Injectable } from '@angular/core';

// Import route guard interfaces and routing utilities
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';

// Import authentication service to check login status and user role
import { AuthService } from './services/auth.service';

@Injectable({
  providedIn: 'root' // Makes this guard available application-wide
})
export class AuthGuard implements CanActivate {

  // Inject AuthService for authentication logic
  // Inject Router for navigation control
  constructor(private auth: AuthService, private router: Router) {}

  // Method that determines whether a route can be activated
  canActivate(route: ActivatedRouteSnapshot): boolean {

    // Step 1: Check if user is logged in
    if (!this.auth.isLoggedIn()) {

      // If not logged in, redirect to login page
      this.router.navigate(['/login']);
      return false; // Block access
    }

    // Step 2: Check if route requires a specific role (e.g., admin)
    const requiredRole = route.data['role'];

    // If role is required and user does not match
    if (requiredRole && this.auth.getRole() !== requiredRole) {

      // Notify user and redirect
      alert('Access denied');
      this.router.navigate(['/login']);
      return false; // Block access
    }

    // Step 3: Allow access if all checks pass
    return true;
  }
}