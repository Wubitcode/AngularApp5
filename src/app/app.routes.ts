// Import the Routes type from Angular Router
// Routes is an array of route definitions for navigation
import { Routes } from '@angular/router';

// Import the components to be used in routing
import { BookListComponent } from './components/book-list/book-list';
import { BookDetailComponent } from './components/book-detail/book-detail';

/*
  Define the application's routes
  Each route maps a URL path to a component
*/
export const routes: Routes = [
  // Route to display the list of all books
  { path: 'books', component: BookListComponent },

  // Route to display details of a single book
  // ':id' is a route parameter that will be available in BookDetailComponent
  { path: 'books/:id', component: BookDetailComponent },

  // Default route
  // Redirect the empty path '' to 'books' (the book list) when the app loads
  { path: '', redirectTo: 'books', pathMatch: 'full' }
];