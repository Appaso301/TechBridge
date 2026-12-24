import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FormService {
  submitContact(payload: unknown): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Your enquiry has been prepared successfully. Please use phone or email for immediate assistance.' }).pipe(delay(650));
  }
}
