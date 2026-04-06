// Angular Application Configuration File

import { ApplicationConfig } from '@angular/core'; // Core type for app-wide configuration
import { provideRouter } from '@angular/router'; // Enables router support
import { routes } from './app.routes'; // Import defined routes
import { provideHttpClient } from '@angular/common/http'; // Enables HTTP client throughout app

// ✅ Application-wide configuration object
export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes), // Sets up routing with the defined routes
    provideHttpClient()   // Registers HTTP client globally for API calls
  ]
};