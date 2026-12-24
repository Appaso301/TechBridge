import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { Subject, of } from 'rxjs';
import { RegistrationComponent } from './registration.component';
import { EmailNotificationService } from '../../services/email-notification.service';
import { WhatsAppNotificationService } from '../../services/whatsapp-notification.service';
import { SeoService } from '../../services/seo.service';

describe('RegistrationComponent', () => {
  let emailNotifications: jasmine.SpyObj<EmailNotificationService>;
  let whatsappNotifications: jasmine.SpyObj<WhatsAppNotificationService>;

  beforeEach(async () => {
    emailNotifications = jasmine.createSpyObj<EmailNotificationService>(
      'EmailNotificationService',
      ['sendRegistrationNotification']
    );
    emailNotifications.sendRegistrationNotification.and.returnValue(of(undefined));
    whatsappNotifications = jasmine.createSpyObj<WhatsAppNotificationService>(
      'WhatsAppNotificationService',
      ['createRegistrationUrl'],
      { isConfigured: true }
    );
    whatsappNotifications.createRegistrationUrl.and.returnValue('https://wa.me/919284563723?text=test');

    await TestBed.configureTestingModule({
      imports: [RegistrationComponent],
      providers: [
        { provide: EmailNotificationService, useValue: emailNotifications },
        { provide: WhatsAppNotificationService, useValue: whatsappNotifications },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: { get: () => null } } } },
        { provide: SeoService, useValue: { setPage: jasmine.createSpy('setPage') } }
      ]
    }).compileComponents();
  });

  function createComponent(): RegistrationComponent {
    const fixture = TestBed.createComponent(RegistrationComponent);
    fixture.detectChanges();
    return fixture.componentInstance;
  }

  function fillValidForm(component: RegistrationComponent): void {
    component.form.setValue({
      fullName: 'Taylor Student',
      email: 'taylor@example.com',
      phone: '9876543210',
      degree: 'BCA',
      college: 'Pune College',
      programmeType: 'Course',
      programme: 'Data Analytics',
      preferredContact: 'Email',
      consent: true
    });
  }

  it('rejects an invalid email and a non-Indian mobile number', () => {
    const component = createComponent();
    fillValidForm(component);
    component.form.controls.email.setValue('not-an-email');
    component.form.controls.phone.setValue('12345');

    expect(component.form.invalid).toBeTrue();
    expect(component.form.controls.email.hasError('email')).toBeTrue();
    expect(component.form.controls.phone.hasError('pattern')).toBeTrue();
  });

  it('requires registration details, consent, and at least three non-space name characters', () => {
    const component = createComponent();
    expect(component.form.invalid).toBeTrue();
    expect(component.form.controls.fullName.hasError('required')).toBeTrue();
    expect(component.form.controls.degree.hasError('required')).toBeTrue();
    expect(component.form.controls.college.hasError('required')).toBeTrue();
    expect(component.form.controls.programme.hasError('required')).toBeTrue();
    expect(component.form.controls.consent.hasError('required')).toBeTrue();

    component.form.controls.fullName.setValue(' A ');
    expect(component.form.controls.fullName.hasError('minlength')).toBeTrue();
  });

  it('sends valid course and internship registrations and keeps the form data', () => {
    const component = createComponent();
    fillValidForm(component);
    expect(component.form.valid).toBeTrue();
    component.submit();

    expect(emailNotifications.sendRegistrationNotification).toHaveBeenCalledTimes(1);
    expect(component.submittedRegistration?.programme).toBe('Data Analytics');
    expect(component.emailNotificationSent).toBeTrue();
    expect(component.whatsappUrl).toContain('wa.me');
    expect(component.form.controls.fullName.value).toBe('Taylor Student');

    component.form.controls.consent.setValue(false);
    component.submit();
    expect(emailNotifications.sendRegistrationNotification).toHaveBeenCalledTimes(1);
    expect(component.submittedRegistration?.programme).toBe('Data Analytics');

    component.form.controls.programmeType.setValue('Internship');
    component.form.controls.programme.setValue('Cloud Computing');
    component.form.controls.email.setValue('taylor@example.com');
    component.form.controls.consent.setValue(true);
    component.submit();

    expect(emailNotifications.sendRegistrationNotification).toHaveBeenCalledTimes(2);
    expect(emailNotifications.sendRegistrationNotification.calls.mostRecent().args[0].programmeType).toBe('Internship');
    expect(emailNotifications.sendRegistrationNotification.calls.mostRecent().args[0].programme).toBe('Cloud Computing');
  });

  it('prevents duplicate submissions while EmailJS is processing', () => {
    const component = createComponent();
    const pendingSend = new Subject<void>();
    emailNotifications.sendRegistrationNotification.and.returnValue(pendingSend);
    fillValidForm(component);

    component.submit();
    component.submit();

    expect(emailNotifications.sendRegistrationNotification).toHaveBeenCalledTimes(1);
    expect(component.submitting).toBeTrue();
    pendingSend.next();
    pendingSend.complete();
    expect(component.submitting).toBeFalse();
  });

  it('does not show success or WhatsApp action when EmailJS fails', () => {
    const component = createComponent();
    const failedSend = new Subject<void>();
    emailNotifications.sendRegistrationNotification.and.returnValue(failedSend);
    fillValidForm(component);

    component.submit();
    failedSend.error(new Error('Delivery failed'));

    expect(component.submittedRegistration).toBeNull();
    expect(component.whatsappUrl).toBe('');
    expect(component.error).toContain('could not deliver');
    expect(component.submitting).toBeFalse();
  });
});
