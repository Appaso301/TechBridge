import { Injectable } from '@angular/core';
import { StudentRegistration } from '../models/student-registration.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class WhatsAppNotificationService {
  get isConfigured(): boolean {
    return /^[1-9]\d{7,14}$/.test(environment.registrationWhatsAppNumber.replace(/\D/g, ''));
  }

  createRegistrationUrl(registration: StudentRegistration): string {
    const number = environment.registrationWhatsAppNumber.replace(/\D/g, '');
    if (!/^[1-9]\d{7,14}$/.test(number)) {
      throw new Error('Configure a valid Info\'sWorld WhatsApp number.');
    }

    const message = [
      'Hello Info\'sWorld Team!',
      '',
      'I have submitted a new registration enquiry.',
      '',
      'Student Details:',
      `Name: ${registration.fullName}`,
      `Email: ${registration.email}`,
      `Phone: ${registration.phone}`,
      `Degree: ${registration.degree}`,
      `College: ${registration.college}`,
      `Programme Type: ${registration.programmeType}`,
      `Programme: ${registration.programme}`,
      `Preferred Contact: ${registration.preferredContact || 'No preference'}`,
      '',
      'Please contact me regarding registration and further details.',
      '',
      'Thank you.',
      "Info'sWorld Student Registration"
    ].join('\n');

    return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
  }
}
