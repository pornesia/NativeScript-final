import { Component, OnInit } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Book } from '../services/api.service';
import { markAsRead, removeFromFavorites } from '../store/books.actions';
import { BooksState } from '../store/books.reducer';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.page.html',
  styleUrls: ['./favorites.page.scss'],
})
export class FavoritesPage implements OnInit {

  favorites$: Observable<Book[]>;
  readBooks$: Observable<number[]>;

  constructor(private store: Store<{ books: BooksState }>) {
    this.favorites$ = this.store.select('books').pipe(
      map(state => state.favorites)
    );
    
    this.readBooks$ = this.store.select('books').pipe(
      map(state => state.readBooks)
    );
  }

  ngOnInit() {}

  removeFromFavorites(bookId: number) {
    this.store.dispatch(removeFromFavorites({ bookId }));
  }

  markAsRead(bookId: number) {
    this.store.dispatch(markAsRead({ bookId }));
  }

  isBookRead(bookId: number, readBooks: number[]): boolean {
    return readBooks.includes(bookId);
  }
}