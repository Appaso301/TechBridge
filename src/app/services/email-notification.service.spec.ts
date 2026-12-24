import emailjs from '@emailjs/browser';
import { firstValueFrom } from 'rxjs';
import { EmailNotificationService } from './email-notification.service';
import { StudentRegistration } from '../models/student-registration.model';
import { environment } from '../../environments/environment';

describe('EmailNotificationService', () => {
  const originalConfig = { ...environment.emailJs };
  const registration: StudentRegistration = {
    fullName: 'Taylor Student',
    email: 'taylor@example.com',
    phone: '9876543210',
    degree: 'BCA',
    college: 'Pune College',
    programmeType: 'Internship',
    programme: 'Cloud Computing',
    preferredContact: 'WhatsApp',
    registrationDateTime: '24 Dec 2026, 5:00 pm'
  };

  beforeEach(() => {
    Object.assign(environment.emailJs, {
      publicKey: 'test-public-key',
      serviceId: 'test-service',
      templateId: 'test-template'
    });
  });

  afterEach(() => {
    Object.assign(environment.emailJs, originalConfig);
  });

  it('sends values using the EmailJS template placeholder names', async () => {
    const send = spyOn(emailjs, 'send').and.returnValue(
      Promise.resolve(new emailjs.EmailJSResponseStatus(200, 'OK'))
    );
    const service = new EmailNotificationService();

    await firstValueFrom(service.sendRegistrationNotification(registration));

    expect(send).toHaveBeenCalledWith('test-service', 'test-template', {
      full_name: 'Taylor Student',
      email: 'taylor@example.com',
      phone: '9876543210',
      degree: 'BCA',
      college: 'Pune College',
      programme_type: 'Internship',
      programme: 'Cloud Computing',
      contact_method: 'WhatsApp',
      registration_date: '24 Dec 2026, 5:00 pm'
    }, { publicKey: 'test-public-key' });
  });
});
