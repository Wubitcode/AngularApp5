// src/app/app.ts

import { Component, signal } from '@angular/core'; // signal is used for reactive state
import { RouterOutlet, RouterModule, Router } from '@angular/router'; // RouterOutlet for rendering routes, RouterModule for routing features

@Component({
  selector: 'app-root', // Root component selector
  standalone: true, // Standalone component, doesn't need NgModule
  imports: [RouterOutlet, RouterModule], // Imports required modules for routing
  templateUrl: './app.html', // HTML template file
  styleUrls: ['./app.css'] // CSS styles for the component
})
export class AppComponent {
  // Reactive state for the app title
  protected readonly title = signal('Book Browser App'); 

  constructor(private router: Router) {} // Inject Router to navigate programmatically

  /**
   * Logout function
   * 💡 Clears all localStorage (removes session) and redirects to login page
   */
  onLogout() {
    localStorage.clear(); // Remove all stored session data (token, role, etc.)
    this.router.navigate(['/login']); // Navigate to login page
  }

  /**
   * Check if a user is logged in
   * @returns boolean - true if user is logged in, false otherwise
   * 💡 Compares 'isLoggedIn' flag in localStorage
   */
  isLoggedIn(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }
}