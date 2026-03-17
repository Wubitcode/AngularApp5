// Import Angular core and configuration utilities
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// Import Angular Router provider for routing configuration
import { provideRouter } from '@angular/router';

// Import HttpClient provider to enable HTTP requests
import { provideHttpClient } from '@angular/common/http';

// Import the routes array defined in app.routes.ts
import { routes } from './app.routes';

/*
  Export a configuration object for the Angular application
  This replaces the traditional NgModule configuration in standalone apps
*/
export const appConfig: ApplicationConfig = {
  providers: [
    // Provide the HttpClient service globally to make HTTP requests
    provideHttpClient(),

    // Enable global error handling for the browser
    // This logs uncaught errors in the console automatically
    provideBrowserGlobalErrorListeners(),

    // Provide the router with the defined application routes
    provideRouter(routes)
  ]
};
