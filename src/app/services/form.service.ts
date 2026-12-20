import { Injectable } from '@angular/core';
import { Observable, delay, of } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class FormService {
  submitRegistration(payload: unknown): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Your registration details have been captured for counselling. Our team can contact you using the details provided.' }).pipe(delay(650));
  }

  submitContact(payload: unknown): Observable<{ success: boolean; message: string }> {
    return of({ success: true, message: 'Your enquiry has been prepared successfully. Please use phone or email for immediate assistance.' }).pipe(delay(650));
  }
}
