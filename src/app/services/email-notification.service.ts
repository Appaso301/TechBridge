import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';
import { defer, from, map, Observable, throwError } from 'rxjs';
import { StudentRegistration } from '../models/student-registration.model';
import { environment } from '../../environments/environment';

export class EmailNotificationConfigurationError extends Error {
  constructor() {
    super('EmailJS public key, service ID, and template ID must be configured.');
    this.name = 'EmailNotificationConfigurationError';
  }
}

@Injectable({ providedIn: 'root' })
export class EmailNotificationService {
  sendRegistrationNotification(registration: StudentRegistration): Observable<void> {
    return defer(() => {
      const { publicKey, serviceId, templateId } = environment.emailJs;
      if (!publicKey || !serviceId || !templateId) {
        return throwError(() => new EmailNotificationConfigurationError());
      }

      return from(emailjs.send(serviceId, templateId, {
        full_name: registration.fullName,
        email: registration.email,
        phone: registration.phone,
        degree: registration.degree,
        college: registration.college,
        programme_type: registration.programmeType,
        programme: registration.programme,
        contact_method: registration.preferredContact || 'No preference',
        registration_date: registration.registrationDateTime
      }, { publicKey })).pipe(
        map(response => {
          if (response.status < 200 || response.status >= 300) {
            throw new Error('EmailJS did not confirm delivery.');
          }
        })
      );
    });
  }
}
