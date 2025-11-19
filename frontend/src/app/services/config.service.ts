import { Injectable } from '@angular/core';
import { Storage } from '@ionic/storage-angular';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  private readonly NGROK_URL_KEY = 'ngrok_url';
  private readonly USERNAME_KEY = 'username';

  constructor(private storage: Storage) {
    this.init();
  }

  async init() {
    await this.storage.create();
  }

  async getNgrokUrl(): Promise<string> {
    return await this.storage.get(this.NGROK_URL_KEY) || 'http://localhost:3000';
  }

  async setNgrokUrl(url: string): Promise<void> {
    await this.storage.set(this.NGROK_URL_KEY, url);
  }

  async getUsername(): Promise<string> {
    return await this.storage.get(this.USERNAME_KEY) || 'Usuario';
  }

  async setUsername(username: string): Promise<void> {
    await this.storage.set(this.USERNAME_KEY, username);
  }
}