// src/app/components/book-list/book-list.ts

// Import core Angular decorators and signal/effect for reactive state management
import { Component, signal, effect } from '@angular/core';

// Import CommonModule for common Angular directives like *ngFor, *ngIf
import { CommonModule } from '@angular/common';

// Import RouterModule to allow navigation via [routerLink]
import { RouterModule } from '@angular/router';

// Import the BookService to fetch book data from the backend
import { BookService } from '../../services/book.service';

// Import the Book interface to ensure type safety
import { Book } from '../../models/book';

/*
  @Component decorator defines this class as an Angular component
  - selector: the HTML tag to use this component
  - standalone: true means it can work independently without being declared in a module
  - imports: modules used in this component (CommonModule for directives, RouterModule for routing)
  - templateUrl: path to the HTML template
  - styleUrls: path to the CSS file for styling
*/
@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
export class BookListComponent {

  // Signal to store the list of books fetched from the backend
  // Signals are reactive variables in Angular that trigger updates when changed
  books = signal<Book[]>([]);

  // Signal to store the loading state (true while fetching data, false when done)
  loading = signal(true);

  /*
    Constructor injects BookService via dependency injection
    and immediately calls loadBooks() to fetch books on component initialization
  */
  constructor(private bookService: BookService) {
    this.loadBooks();
  }

  /*
    loadBooks(): Fetches book data from the BookService
    Uses HttpClient inside the service to get data from JSON Server
    Subscribes to the Observable to handle data asynchronously
  */
  loadBooks() {
    // Set loading signal to true before starting HTTP request
    this.loading.set(true);

    // Call getBooks() from BookService and subscribe to the Observable
    this.bookService.getBooks().subscribe({

      // next callback: called when data is successfully fetched
      next: (data: Book[]) => {
        this.books.set(data);  // Update the 'books' signal with fetched data
        this.loading.set(false); // Stop the loading indicator
      },

      // error callback: called if there is an error fetching data
      error: (err: any) => {
        console.error('Error fetching books:', err);
        this.loading.set(false); // Stop loading even if there is an error
      }
    });
  }

  // ===============================
  // Add a new book
  // ===============================
  addBook() {
    // For demonstration, you could navigate to an "Add Book" page
    // Or open a modal with a form
    console.log('Add Book clicked');
    // Example navigation (if you have a route for adding a book):
    // this.router.navigate(['/books/add']);
  }

  // ===============================
  // Edit an existing book
  // ===============================
  editBook(book: Book) {
    // You can navigate to an "Edit Book" page with the book's id
    console.log('Edit Book clicked:', book);
    // Example navigation:
    // this.router.navigate(['/books/edit', book.id]);
  }

  // ===============================
  // Delete a book
  // ===============================
  deleteBook(bookId: number) {
    // Call the service to delete the book, then refresh the list
    this.bookService.deleteBook(bookId).subscribe({
      next: () => {
        console.log('Book deleted:', bookId);
        // Reload the updated book list after deletion
        this.loadBooks();
      },
      error: (err: any) => {
        console.error('Error deleting book:', err);
      }
    });
  }
}