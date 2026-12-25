import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { map, Observable } from 'rxjs';

interface PageVisitResponse {
  count: number;
}

@Injectable({ providedIn: 'root' })
export class VisitorCounterService {
  constructor(private readonly http: HttpClient) {}

  recordPageView(): Observable<number> {
    return this.http.post<PageVisitResponse>('/api/visits', {}).pipe(
      map(response => {
        if (!Number.isSafeInteger(response.count) || response.count < 1) {
          throw new Error('The visitor counter returned an invalid count.');
        }
        return response.count;
      })
    );
  }
}
