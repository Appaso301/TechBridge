import { CommonModule } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY, catchError, concatMap, filter, merge, of, tap } from 'rxjs';
import { APP_CONFIG } from '../core/app.config';
import { VisitorCounterService } from '../services/visitor-counter.service';

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './site-footer.component.html',
  styleUrls: ['./site-footer.component.css']
})
export class SiteFooterComponent implements OnInit {
  readonly config = APP_CONFIG;
  visitorCount: number | null = null;
  counterUnavailable = false;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private readonly router: Router,
    private readonly visitorCounter: VisitorCounterService
  ) {}

  ngOnInit(): void {
    const initialPageView = this.router.navigated ? of(null) : EMPTY;
    merge(
      initialPageView,
      this.router.events.pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
    ).pipe(
      concatMap(() => this.visitorCounter.recordPageView().pipe(
        tap(count => {
          this.visitorCount = count;
          this.counterUnavailable = false;
        }),
        catchError(error => {
          console.error('Unable to update the Info\'sWorld page-visit counter.', error);
          this.visitorCount = null;
          this.counterUnavailable = true;
          return EMPTY;
        })
      )),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe();
  }
}
