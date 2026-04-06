// Import Angular core features and lifecycle hook
import { Component, OnInit } from '@angular/core';

// Import BookService to communicate with backend (API)
import { BookService } from '../../services/book.service';

// Import CommonModule to use Angular directives like *ngFor
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin-dashboard', // Component selector used in HTML
  standalone: true, // Standalone component (no NgModule needed)
  imports: [CommonModule], // Required for structural directives
  templateUrl: './admin-dashboard.html', // HTML template
  styleUrls: ['./admin-dashboard.css'] // CSS styles
})
export class AdminDashboardComponent implements OnInit {

  // Array to store books fetched from backend
  books: any[] = [];

  // Inject BookService to access API methods
  constructor(private bookService: BookService) {}

  // Lifecycle hook runs when component initializes
  ngOnInit() {
    this.loadBooks(); // Load books when page opens
  }

  // Fetch all books from backend API
  loadBooks() {
    this.bookService.getBooks().subscribe(data => {
      this.books = data; // Store books in array for display
    });
  }

  // ➕ Add a new book
  addBook() {
    // Temporary book object (can be replaced with form input)
    const newBook = {
      title: 'New Book',
      author: 'Unknown'
    };

    // Call backend to add book
    this.bookService.addBook(newBook).subscribe(() => {
      this.loadBooks(); // Refresh book list after adding
    });
  }

  // ✏️ Edit an existing book
  editBook(book: any) {
    // Create updated version of book
    const updatedBook = {
      ...book, // Keep existing data
      title: book.title + ' (Updated)' // Modify title
    };

    // Send updated book to backend
    this.bookService.updateBook(updatedBook).subscribe(() => {
      this.loadBooks(); // Refresh list after update
    });
  }

  // 🗑️ Delete a book by ID
  deleteBook(id: number) {
    // Confirm before deleting
    if (!confirm('Are you sure you want to delete this book?')) return;

    // Call backend to delete book
    this.bookService.deleteBook(id).subscribe(() => {
      this.loadBooks(); // Refresh list after deletion
    });
  }
}