import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of, from } from 'rxjs';
import { map, mergeMap, catchError } from 'rxjs/operators';
import { ApiService } from '../services/api.service';
import * as BooksActions from './books.actions';

@Injectable()
export class BooksEffects {

  loadBooks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(BooksActions.loadBooks),
      mergeMap(() => from(this.apiService.searchBooks({})).pipe(
          map(response => BooksActions.loadBooksSuccess({ books: response.data })),
          catchError(error => of(BooksActions.loadBooksFailure({ error: error.message })))
        )
      )
    )
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}
}