import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book';

@Component({
  selector: 'app-book-detail',
  standalone: true, // Standalone component (no NgModule required)
  imports: [CommonModule, RouterModule], // Required modules for template
  templateUrl: './book-detail.html',
  styleUrls: ['./book-detail.css']
})
export class BookDetailComponent {
  // Signal to store the selected book
  book = signal<Book | null>(null);

  // Signal to indicate loading state
  loading = signal(true);

  // Signal to store the list of favorite book IDs
  favorites = signal<number[]>([]);

  constructor(
    private route: ActivatedRoute, // To get the route parameter (book id)
    private bookService: BookService // To fetch book data from the service
  ) {
    this.loadBook(); // Load book on component initialization
  }

  /**
   * Loads the book based on the id from the route parameter
   */
  loadBook() {
    const idParam = this.route.snapshot.paramMap.get('id'); // Get book id from URL
    const id = idParam ? Number(idParam) : undefined;       // Convert to number safely
    if (id === undefined) return;                           // Do nothing if id is missing

    this.loading.set(true); // Show loading spinner if needed

    this.bookService.getBookById(id).subscribe({
      next: (data: Book) => {
        this.book.set(data);   // Set the retrieved book to the signal
        this.loading.set(false); // Hide loading spinner
      },
      error: (err: any) => {
        console.error('Error fetching book:', err);
        this.loading.set(false); // Hide loading even on error
      }
    });
  }

  /**
   * Toggle favorite status for the current book
   * If the book is already in favorites, remove it
   * If not, add it
   * @param bookId - The ID of the book to toggle
   */
  toggleFavorite(bookId?: number) {
    if (bookId === undefined) return; // ignore undefined

    const currentFavorites = this.favorites();
    if (currentFavorites.includes(bookId)) {
      // Remove bookId from favorites
      this.favorites.set(currentFavorites.filter(id => id !== bookId));
    } else {
      // Add bookId to favorites
      this.favorites.set([...currentFavorites, bookId]);
    }
  }

  /**
   * Check if the current book is favorited
   * Returns false if book or id is undefined
   */
  isFavorited(): boolean {
    const id = this.book()?.id; // Get book id safely
    return id !== undefined && this.favorites().includes(id);
  }
}