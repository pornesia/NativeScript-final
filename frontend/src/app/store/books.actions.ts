import { createAction, props } from '@ngrx/store';
import { Book } from '../services/api.service';

export const addToFavorites = createAction(
  '[Books] Add to Favorites',
  props<{ book: Book }>()
);

export const removeFromFavorites = createAction(
  '[Books] Remove from Favorites',
  props<{ bookId: number }>()
);

export const markAsRead = createAction(
  '[Books] Mark as Read',
  props<{ bookId: number }>()
);