// src/app/models/book.ts

/*
  Book interface defines the structure (shape) of a book object in our app.
  Using an interface ensures type safety when working with books in Angular.
*/
export interface Book {

  // Unique identifier for the book
  // Used for routing (e.g., /books/:id) and signals
  id: number;

  // Title of the book, displayed in cards and detail pages
  title: string;

  // Author of the book, shown in the book card and detail view
  author: string;

  // Short description or summary of the book
  // Can be used in card previews or detail page
  description: string;

  // URL or path to the book cover image
  // Optional: the '?' means this property is not required
  // If no image is provided, the card could show a placeholder
  image?: string;
}