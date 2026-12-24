import { WhatsAppNotificationService } from './whatsapp-notification.service';
import { StudentRegistration } from '../models/student-registration.model';

describe('WhatsAppNotificationService', () => {
  const registration: StudentRegistration = {
    fullName: 'Taylor Student',
    email: 'taylor@example.com',
    phone: '9876543210',
    degree: 'BCA',
    college: 'Pune College',
    programmeType: 'Course',
    programme: 'Data Analytics',
    preferredContact: 'WhatsApp',
    registrationDateTime: '24 Dec 2026, 5:00 pm'
  };

  it('creates an encoded click-to-chat URL with the registration details', () => {
    const service = new WhatsAppNotificationService();
    const url = service.createRegistrationUrl(registration);
    const [path, encodedMessage] = url.split('?text=');
    const message = decodeURIComponent(encodedMessage);

    expect(path).toBe('https://wa.me/919284563723');
    expect(message).toContain('Name: Taylor Student');
    expect(message).toContain('Programme: Data Analytics');
    expect(message).toContain('Preferred Contact: WhatsApp');
    expect(message).toContain("Info'sWorld Student Registration");
    expect(url).toContain('%0A');
  });
});
