import { Component, DestroyRef, HostListener, OnInit, inject } from '@angular/core';
import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { filter } from 'rxjs';
import { SiteHeaderComponent } from './layouts/site-header.component';
import { SiteFooterComponent } from './layouts/site-footer.component';
import { ChatbotComponent } from './shared/chatbot/chatbot.component';
import { APP_CONFIG } from './core/app.config';
import { CourseService } from './services/course.service';
import { SeoPageMetadata, SeoService } from './services/seo.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, NgOptimizedImage, SiteHeaderComponent, SiteFooterComponent, ChatbotComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  readonly config = APP_CONFIG;
  locationNoticeOpen = false;
  announcementVisible = true;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private readonly router: Router,
    private readonly activatedRoute: ActivatedRoute,
    private readonly courses: CourseService,
    private readonly seo: SeoService
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => this.updateSeoForCurrentRoute());
  }

  dismissAnnouncement(): void {
    this.announcementVisible = false;
  }

  @HostListener('document:keydown.escape')
  closeLocationNotice(): void {
    this.locationNoticeOpen = false;
  }

  private updateSeoForCurrentRoute(): void {
    let route = this.activatedRoute.snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }

    if (route.routeConfig?.path === 'training/:courseId') {
      const courseId = route.paramMap.get('courseId');
      const course = courseId ? this.courses.getCourse(courseId) : undefined;
      if (course) {
        this.seo.setCoursePage(course, this.router.url);
      } else {
        this.seo.setNotFound(this.router.url);
      }
      return;
    }

    const metadata = route.data['seo'] as SeoPageMetadata | undefined;
    if (metadata) {
      this.seo.setPage(metadata, this.router.url);
    }
  }
}
