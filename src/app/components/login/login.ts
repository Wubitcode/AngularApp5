// Import Angular core functionality
import { Component } from '@angular/core';

// Import Router for navigation and RouterLink for template links
import { Router, RouterLink } from '@angular/router';

// Import FormsModule for template-driven forms (ngModel)
import { FormsModule } from '@angular/forms';

// Import CommonModule for structural directives (*ngIf, etc.)
import { CommonModule } from '@angular/common';

// Import AuthService to handle authentication with backend
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login', // Component selector
  standalone: true, // Standalone component (no NgModule required)
  imports: [FormsModule, CommonModule, RouterLink], // Required modules for template
  templateUrl: './login.html', // HTML template
  styleUrls: ['./login.css'] // Component styles
})
export class LoginComponent {

  // Form input fields (bound using ngModel)
  username = '';
  password = '';

  // Stores error messages to display in UI
  errorMessage = ''; // ✅ Matches template condition (@if errorMessage)

  // Loading state to indicate request in progress
  loading = false;

  // Inject AuthService for API calls and Router for navigation
  constructor(private authService: AuthService, private router: Router) {}

  // Method triggered when user submits login form
  onLogin() {

    // Reset previous error message
    this.errorMessage = '';

    // 🛡️ Basic client-side validation
    if (!this.username || !this.password) {
      this.errorMessage = 'Please enter both username and password.';
      return;
    }

    // Set loading state
    this.loading = true;

    // 🚀 Call AuthService to authenticate user with backend (PHP API)
    this.authService.login({ username: this.username, password: this.password }).subscribe({

      // Handle successful HTTP response
      next: (response) => {
        this.loading = false;

        // Check if login was successful
        if (response.success) {

          console.log('Login successful. Role:', response.role);

          // ✅ Role-Based Access Control (RBAC)
          // Redirect user based on their role
          if (response.role?.toLowerCase() === 'admin') {
            this.router.navigate(['/admin-dashboard']); // Admin route
          } else {
            this.router.navigate(['/books']); // Regular user route
          }

        } else {
          // Backend returned failure (e.g., invalid credentials)
          this.errorMessage = response.message || 'Login failed. Please try again.';
        }
      },

      // Handle HTTP or server error
      error: (err) => {
        this.loading = false;

        // Display generic error message
        this.errorMessage = 'Could not connect to the security server.';

        // Log error for debugging
        console.error('Login error:', err);
      }
    });
  }
}