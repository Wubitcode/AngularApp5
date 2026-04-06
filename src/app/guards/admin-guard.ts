// src/app/guards/admin.guard.ts

import { inject } from '@angular/core'; // Allows injecting services in standalone functions (like CanActivateFn)
import { Router, CanActivateFn } from '@angular/router'; // Router for navigation, CanActivateFn for guard function
import { AuthService } from '../services/auth.service'; // Your AuthService (optional if you want central auth logic)

/**
 * AdminGuard
 * 🚦 Protects routes that should only be accessible by administrators
 */
export const AdminGuard: CanActivateFn = (route, state) => {
  // ✅ Inject services in a standalone guard function
  const authService = inject(AuthService); // AuthService instance
  const router = inject(Router);           // Router instance

  // 🔑 Check the stored role in localStorage
  // This assumes 'userRole' is set at login
  const role = localStorage.getItem('userRole'); 

  if (role === 'admin') {
    // ✅ Role matches admin, allow route activation
    return true; 
  } else {
    // ⚠️ Role is not admin, deny access
    alert("Access Denied: Administrator privileges required.");
    router.navigate(['/books']); // Redirect non-admin users to a safe page
    return false; // Block route activation
  }
};