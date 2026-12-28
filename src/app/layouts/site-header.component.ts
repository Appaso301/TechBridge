import { Component } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { APP_CONFIG } from '../core/app.config';

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule, NgOptimizedImage, RouterLink, RouterLinkActive],
  templateUrl: './site-header.component.html',
  styleUrls: ['./site-header.component.css']
})
export class SiteHeaderComponent {
  mobileOpen = false;
  offerVisible = true;
  readonly config = APP_CONFIG;
  readonly links = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Training', path: '/training' },
    { label: 'Internships', path: '/internships' },
    { label: 'Why Us', path: '/why-choose-us' },
    { label: 'Contact', path: '/contact' }
  ];
  closeMenu(): void { this.mobileOpen = false; }
  dismissOffer(): void { this.offerVisible = false; }
}
