import { Component, OnInit } from '@angular/core';
import { ConfigService } from '../../services/config.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.page.html',
  styleUrls: ['./settings.page.scss'],
  standalone: false  // Esto es importante
})
export class SettingsPage implements OnInit {

  username: string = '';
  ngrokUrl: string = '';

  constructor(private configService: ConfigService) { }

  async ngOnInit() {
    this.username = await this.configService.getUsername();
    this.ngrokUrl = await this.configService.getNgrokUrl();
  }

  async saveSettings() {
    await this.configService.setUsername(this.username);
    await this.configService.setNgrokUrl(this.ngrokUrl);
  }
}