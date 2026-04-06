// Import Angular core and lifecycle hook
import { Component, OnInit } from '@angular/core';

// Import CommonModule for directives like *ngFor and *ngIf
import { CommonModule } from '@angular/common';

// Import FormsModule to use ngModel for search input
import { FormsModule } from '@angular/forms';

// Import Book interface (strong typing for better structure)
import { Book } from '../../models/book';

// Import BookService to fetch books from backend API
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-browser', // Component selector
  standalone: true, // Standalone component (no NgModule required)
  imports: [CommonModule, FormsModule], // Required modules
  templateUrl: './book-browser.html', // HTML template
  styleUrls: ['./book-browser.css'] // CSS styling
})
export class BookBrowserComponent implements OnInit {

  // Array to store books retrieved from backend
  books: Book[] = [];

  // Variable bound to search input field
  searchTerm: string = '';

  // Inject BookService for API communication
  constructor(private bookService: BookService) {}

  // Lifecycle hook - runs when component loads
  ngOnInit() {
    // Fetch books from backend
    this.bookService.getBooks().subscribe(data => {
      this.books = data; // Store data in books array
    });
  }

  // Getter method to filter books based on search term
  get filteredBooks() {
    return this.books.filter(book => 

      // Match search term with book title (case insensitive)
      book.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||

      // Match search term with book author (case insensitive)
      book.author.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}