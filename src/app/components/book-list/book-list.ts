import { Component, signal, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './book-list.html',
  styleUrls: ['./book-list.css']
})
// ... (keep your imports at the top)

export class BookListComponent implements OnInit {
  userRole = signal<string | null>(localStorage.getItem('userRole'));
  books = signal<Book[]>([]);
  loading = signal(true);
  private bookService = inject(BookService);

  ngOnInit() {
    this.userRole.set(localStorage.getItem('userRole'));
    this.loadBooks();
  }

  loadBooks() {
    this.loading.set(true);
    this.bookService.getBooks().subscribe({
      next: (data: Book[]) => {
        this.books.set(data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error:', err);
        this.loading.set(false);
      }
    });
  }

  // 🟢 FIXED: Using 'any' here because a NEW book doesn't have an 'id' yet
  addBook() {
    const title = prompt("Enter Book Title:");
    const author = prompt("Enter Author:");
    const description = prompt("Enter Description:");

    if (title && author) {
      const newBook: any = { // Use 'any' to avoid the "Missing ID" error
        title: title,
        author: author,
        description: description,
        image: 'cybersecurityforbiginner.png' 
      };

      this.bookService.addBook(newBook).subscribe({
        next: (res) => {
          alert("Book Added!");
          this.loadBooks();
        },
        error: (err) => console.error("Add failed", err)
      });
    }
  }

  editBook(book: Book) {
    const newTitle = prompt("Edit Title:", book.title);
    if (newTitle) {
      const updatedBook = { ...book, title: newTitle };
      this.bookService.updateBook(updatedBook).subscribe({
        next: () => {
          alert("Updated!");
          this.loadBooks();
        }
      });
    }
  }

  deleteBook(bookId: number) {
    if (this.userRole()?.toLowerCase() !== 'admin') return;
    if (confirm('Delete this book?')) {
      this.bookService.deleteBook(bookId).subscribe({
        next: () => this.loadBooks()
      });
    }
  }
} 