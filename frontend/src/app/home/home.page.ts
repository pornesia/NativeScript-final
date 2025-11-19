import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Book } from '../services/api.service';
import { BooksState } from '../store/books.reducer';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false  // Esto es importante
})
export class HomePage {

  readBooks$: Observable<Book[]>;
  favoritesCount$: Observable<number>;

  constructor(private store: Store<{ books: BooksState }>) {
    this.readBooks$ = this.store.select('books').pipe(
      map(state => {
        const readBookIds = state.readBooks;
        return state.favorites.filter(book => readBookIds.includes(book.id));
      })
    );

    this.favoritesCount$ = this.store.select('books').pipe(
      map(state => state.favorites.length)
    );
  }
}