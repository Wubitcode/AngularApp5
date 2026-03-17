// src/app/services/book.service.ts

// Importing the Injectable decorator from Angular
// This allows Angular to inject this service wherever it is needed
import { Injectable } from '@angular/core';

// Importing HttpClient to make HTTP requests (GET, POST, PUT, DELETE, etc.)
import { HttpClient } from '@angular/common/http';

// Importing Observable from RxJS for handling asynchronous data streams
import { Observable } from 'rxjs';

// Importing the Book interface/model that defines the shape of a book object
import { Book } from '../models/book';

/*
  @Injectable decorator marks this class as a service that can be injected
  'providedIn: root' means Angular will create a single instance (singleton)
  of this service that is available throughout the entire app
*/
@Injectable({ providedIn: 'root' })
export class BookService {

  // URL of the backend API (JSON Server)
  // This is where all books are stored
  private apiUrl = 'http://localhost:3000/books';

  /*
    Angular automatically injects HttpClient into the constructor
    so we can use it to make HTTP requests
  */
  constructor(private http: HttpClient) {}

  /*
    Method to get all books from the backend
    Returns an Observable of type Book array
    Components can subscribe to this observable to get the data
  */
  getBooks(): Observable<Book[]> {
    // HTTP GET request to fetch all books
    return this.http.get<Book[]>(this.apiUrl);
  }

  /*
    Method to get a single book by its id
    Accepts the book's id as a parameter
    Returns an Observable of type Book
  */
  getBookById(id: number): Observable<Book> {
    // HTTP GET request to fetch a specific book by appending id to the API URL
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }
  /** CREATE: Add a new book */
  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(this.apiUrl, book);
  }

  /** UPDATE: Update an existing book by ID */
  updateBook(book: Book): Observable<Book> {
    return this.http.put<Book>(`${this.apiUrl}/${book.id}`, book);
  }

  /** DELETE: Remove a book by ID */
  deleteBook(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}