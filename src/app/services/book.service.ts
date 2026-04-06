// Import Angular dependency injection system
import { Injectable } from '@angular/core';

// Import HttpClient to communicate with backend API (PHP)
import { HttpClient } from '@angular/common/http';

// Import Observable for handling async HTTP responses
import { Observable } from 'rxjs';

// Import Book model (type safety)
import { Book } from '../models/book';

// Import environment configuration (API base URL)
import { environment } from '../../environments/environment';

// Make this service available globally (singleton)
@Injectable({
  providedIn: 'root'
})
export class BookService {

  // 🌐 Base API URL (e.g., http://localhost/book_browser_api)
  private apiUrl = environment.apiUrl;

  // Inject HttpClient to perform HTTP requests
  constructor(private http: HttpClient) {}

  /**
   * 📖 READ: Fetch all books
   * Used by: BookListComponent
   * Endpoint: GET /get_books.php
   */
  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${this.apiUrl}/get_books.php`);
  }

  /**
   * 📖 READ: Fetch a single book by ID
   * Used by: BookDetailComponent
   * Endpoint: GET /get_book_details.php?id=ID
   * 💡 Accepts string | number (route params are strings)
   */
  getBookById(id: string | number): Observable<Book> {
    return this.http.get<Book>(`${this.apiUrl}/get_book_details.php?id=${id}`);
  }

  /**
   * ➕ CREATE: Add a new book
   * Used by: Admin panel
   * Endpoint: POST /add_book.php
   * 💡 Uses 'any' because new book has no ID yet
   */
  addBook(book: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/add_book.php`, book);
  }

  /**
   * ✏️ UPDATE: Modify an existing book
   * Used by: Admin panel (Edit feature)
   * Endpoint: POST /update_book.php
   */
  updateBook(book: Book): Observable<any> {
    return this.http.post(`${this.apiUrl}/update_book.php`, book);
  }

  /**
   * ❌ DELETE: Remove a book by ID
   * Used by: Admin panel (Delete feature)
   * Endpoint: POST /delete_book.php
   * 💡 Sends ID as JSON body for PHP (php://input)
   */
  deleteBook(id: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/delete_book.php`, { id: id });
  }
}