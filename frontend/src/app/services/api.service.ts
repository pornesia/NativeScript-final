import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { ConfigService } from './config.service';
import { firstValueFrom } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  author: string;
  genre: string;
}

export interface BooksResponse {
  success: boolean;
  data: Book[];
  total: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  constructor(
    private http: HttpClient,
    private configService: ConfigService
  ) { }

  async searchBooks(filters: { title?: string; author?: string; genre?: string }): Promise<BooksResponse> {
    const baseUrl = await this.configService.getNgrokUrl();
    
    let params = new HttpParams();
    if (filters.title) params = params.set('title', filters.title);
    if (filters.author) params = params.set('author', filters.author);
    if (filters.genre) params = params.set('genre', filters.genre);

    return firstValueFrom(
      this.http.get<BooksResponse>(`${baseUrl}/api/books`, { params })
    );
  }
}