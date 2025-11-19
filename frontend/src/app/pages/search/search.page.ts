import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Store } from '@ngrx/store';
import { ApiService, Book } from '../../services/api.service';
import { addToFavorites } from '../../store/books.actions';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: false  // Esto es importante
})
export class SearchPage implements OnInit {

  books: Book[] = [];
  searchTerm: string = '';
  loading: boolean = false;

  constructor(
    private apiService: ApiService,
    private store: Store
  ) { }

  ngOnInit() {
    this.searchBooks();
  }

  async searchBooks() {
    this.loading = true;
    try {
      const filters: any = {};
      if (this.searchTerm) {
        filters.title = this.searchTerm;
      }
      
      const response = await this.apiService.searchBooks(filters);
      this.books = response.data;
    } catch (error) {
      console.error('Error buscando libros:', error);
    } finally {
      this.loading = false;
    }
  }

  addToFavorites(book: Book) {
    this.store.dispatch(addToFavorites({ book }));
  }

  onSearchChange(event: any) {
    this.searchTerm = event.detail.value;
    this.searchBooks();
  }
}