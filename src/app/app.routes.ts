// Angular Routing Configuration
// This file defines all the routes for the Angular application and protects certain routes with guards.

import { Routes } from '@angular/router'; // Core Angular routing type
import { LoginComponent } from './components/login/login'; // Login page component
import { RegisterComponent } from './components/register/register'; // User registration page
import { BookBrowserComponent } from './components/book-browser/book-browser'; // Public book listing
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard'; // Admin-only dashboard
import { BookDetailComponent } from './components/book-detail/book-detail'; // Book details view for individual books
import { AuthGuard } from './auth-guard'; // Guard to protect authenticated routes
import { AdminGuard } from './guards/admin-guard'; // Guard to protect admin-only routes

export const routes: Routes = [
  // Default route redirects to login page
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Public authentication routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Protected Book Browser route, requires login
  { 
    path: 'books', 
    component: BookBrowserComponent, 
    canActivate: [AuthGuard] // Only logged-in users can access
  },

  // Dynamic route for viewing individual book details
  { 
    path: 'books/:id', 
    component: BookDetailComponent, 
    canActivate: [AuthGuard] // Requires login
  },

  // Admin-only route for dashboard
  { 
    path: 'admin-dashboard', 
    component: AdminDashboardComponent, 
    canActivate: [AdminGuard], // Only admins can access
    data: { role: 'admin' } // Optional metadata for the route
  },

  // Catch-all route redirects to login if no match found
  { path: '**', redirectTo: '/login' }
];