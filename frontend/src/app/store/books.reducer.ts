import { createReducer, on } from '@ngrx/store';
import * as BooksActions from './books.actions';
import { Book } from '../services/api.service';

export interface BooksState {
  favorites: Book[];
  readBooks: number[];
}

export const initialState: BooksState = {
  favorites: [],
  readBooks: []
};

export const booksReducer = createReducer(
  initialState,
  
  on(BooksActions.addToFavorites, (state, { book }) => ({
    ...state,
    favorites: [...state.favorites, book]
  })),
  
  on(BooksActions.removeFromFavorites, (state, { bookId }) => ({
    ...state,
    favorites: state.favorites.filter(book => book.id !== bookId)
  })),
  
  on(BooksActions.markAsRead, (state, { bookId }) => ({
    ...state,
    readBooks: [...state.readBooks, bookId]
  }))
);