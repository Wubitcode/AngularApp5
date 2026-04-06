// src/app/components/register/register.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // Reactive Forms modules
import { CommonModule } from '@angular/common'; // Common Angular directives (ngIf, ngFor, etc.)
import { Router, RouterLink } from '@angular/router'; // Router for navigation, RouterLink for template links
import { AuthService } from '../../services/auth.service'; // Handles communication with PHP backend

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink], // Standalone component imports
  templateUrl: './register.html', // Template file
  styleUrls: ['./register.css']   // Styles for this component
})
export class RegisterComponent implements OnInit {
  registerForm!: FormGroup;  // 🔑 Reactive form object
  loading = false;           // Tracks form submission state
  errorMessage = '';         // Stores error messages to show in template

  constructor(
    private fb: FormBuilder,       // FormBuilder to easily create form group
    private authService: AuthService, // Service to handle backend registration
    private router: Router         // Router for navigation after success
  ) {}

  ngOnInit() {
    // 🛡️ Initialize the form with validation rules
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]], // Username: min 3 chars
      email: ['', [Validators.required, Validators.email]],           // Valid email required
      password: ['', [Validators.required, Validators.minLength(8)]], // Password: min 8 chars
      role: ['user', Validators.required] // Default role is 'user'; admin can be assigned manually
    });
  }

  onSubmit() {
    console.log('REGISTER ATTEMPTED'); // ✅ Debugging: confirm button click

    // 🚨 Form validation check
    if (this.registerForm.invalid) {
      this.errorMessage = 'Please complete the form correctly (8+ char password).';
      console.warn('FORM INVALID:', this.registerForm.value); // Log invalid form
      return; // Stop submission if invalid
    }

    this.loading = true;  // Show loading indicator
    this.errorMessage = ''; // Clear previous errors

    // 🚀 Call AuthService to send form data to PHP backend
    this.authService.register(this.registerForm.value).subscribe({
      next: (response: any) => {
        this.loading = false; // Stop loading indicator
        if (response.success) {
          alert('Registration successful! Please log in.'); // Notify user
          this.router.navigate(['/login']); // Redirect to login page
        } else {
          // Display backend error (e.g., username exists)
          this.errorMessage = response.message || 'Registration failed.';
        }
      },
      error: (err) => {
        // Network or server error handling
        this.loading = false;
        this.errorMessage = 'Network error: Could not reach the server.';
        console.error('Registration Error:', err);
      }
    });
  }
}