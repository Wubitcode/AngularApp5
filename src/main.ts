// Import Angular function to bootstrap a standalone application
import { bootstrapApplication } from '@angular/platform-browser';

// Import application configuration (providers, routing, etc.)
import { appConfig } from './app/app.config';

// Import root component (entry point of the app)
import { AppComponent } from './app/app'; // ✅ Ensure this matches exported class

// Bootstrap the Angular application
// - Initializes the app with AppComponent as root
// - Applies global configuration from appConfig
bootstrapApplication(AppComponent, appConfig)

  // Catch and log any errors during application startup
  .catch((err) => console.error(err));