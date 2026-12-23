import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { SiteHeaderComponent } from './layouts/site-header.component';
import { SiteFooterComponent } from './layouts/site-footer.component';
import { ChatbotComponent } from './shared/chatbot/chatbot.component';
import { APP_CONFIG } from './core/app.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SiteHeaderComponent, SiteFooterComponent, ChatbotComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  readonly config = APP_CONFIG;
  locationNoticeOpen = false;
  announcementVisible = true;

  dismissAnnouncement(): void {
    this.announcementVisible = false;
  }

  @HostListener('document:keydown.escape')
  closeLocationNotice(): void {
    this.locationNoticeOpen = false;
  }
}
