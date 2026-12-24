import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AbstractControl,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  ValidationErrors,
  Validators
} from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { APP_CONFIG } from '../../core/app.config';
import {
  PreferredContactMethod,
  RegistrationProgrammeType,
  StudentRegistration
} from '../../models/student-registration.model';
import {
  EmailNotificationConfigurationError,
  EmailNotificationService
} from '../../services/email-notification.service';
import { WhatsAppNotificationService } from '../../services/whatsapp-notification.service';
import { SeoService } from '../../services/seo.service';

function minimumTrimmedLength(minimum: number) {
  return (control: AbstractControl): ValidationErrors | null => {
    const length = typeof control.value === 'string' ? control.value.trim().length : 0;
    return length >= minimum
      ? null
      : { minlength: { requiredLength: minimum, actualLength: length } };
  };
}

type RegistrationFormControls = {
  fullName: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  degree: FormControl<string>;
  college: FormControl<string>;
  programmeType: FormControl<RegistrationProgrammeType>;
  programme: FormControl<string>;
  preferredContact: FormControl<PreferredContactMethod | ''>;
  consent: FormControl<boolean>;
};

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent implements OnInit {
  readonly courses = [
    'AWS Cloud Computing with AI',
    'Microsoft Azure Cloud',
    'Data Science with AI',
    'Data Analytics',
    'Generative AI',
    'Python Full Stack Development'
  ];

  readonly internships = [
    'Full Stack Web Development',
    'Python & AI / ML',
    'Cloud Computing',
    'Cyber Security',
    'Data Analytics',
    'Linux Administration'
  ];

  readonly degrees = ['BBA', 'BCA', 'BCS', 'Engineering', 'Other'];
  readonly contactMethods: PreferredContactMethod[] = ['Email', 'Phone Call', 'WhatsApp'];
  readonly successMessage = "Thank you for registering with Info'sWorld! Your registration enquiry has been received. Our team will contact you shortly.";
  readonly adminEmail = APP_CONFIG.email;

  readonly form: FormGroup<RegistrationFormControls>;

  submitting = false;
  error = '';
  submittedRegistration: StudentRegistration | null = null;
  whatsappUrl = '';
  whatsappConfigurationError = '';
  emailNotificationSent = false;
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly route: ActivatedRoute,
    private readonly emailNotifications: EmailNotificationService,
    private readonly whatsappNotifications: WhatsAppNotificationService,
    seo: SeoService
  ) {
    this.form = this.formBuilder.nonNullable.group({
      fullName: ['', [Validators.required, minimumTrimmedLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
      degree: ['', Validators.required],
      college: ['', [Validators.required, Validators.pattern(/\S/)]],
      programmeType: ['Course' as RegistrationProgrammeType, Validators.required],
      programme: ['', Validators.required],
      preferredContact: ['' as PreferredContactMethod | ''],
      consent: [false, Validators.requiredTrue]
    });
    seo.setPage(
      'Student Registration | Info\'sWorld',
      'Submit a student registration enquiry for Info\'sWorld courses or internships in Pune.'
    );
  }

  get programmeOptions(): string[] {
    return this.form.controls.programmeType.value === 'Course' ? this.courses : this.internships;
  }

  ngOnInit(): void {
    this.form.controls.programmeType.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        if (!this.programmeOptions.includes(this.form.controls.programme.value)) {
          this.form.controls.programme.setValue('');
        }
      });

    this.form.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.clearSubmissionStatusAfterEdit());

    const type = this.route.snapshot.queryParamMap.get('type');
    if (type === 'Course' || type === 'Internship') {
      this.form.controls.programmeType.setValue(type);
    }

    const programme = this.route.snapshot.queryParamMap.get('program');
    if (programme && this.programmeOptions.includes(programme)) {
      this.form.controls.programme.setValue(programme);
    }
  }

  submit(): void {
    this.error = '';
    if (this.submitting || this.submittedRegistration) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const values = this.form.getRawValue();
    const registration: StudentRegistration = {
      fullName: values.fullName.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      degree: values.degree,
      college: values.college.trim(),
      programmeType: values.programmeType,
      programme: values.programme,
      preferredContact: values.preferredContact,
      registrationDateTime: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
        timeZone: 'Asia/Kolkata'
      })
    };

    this.submitting = true;
    this.emailNotifications.sendRegistrationNotification(registration)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.submitting = false;
          this.submittedRegistration = registration;
          this.emailNotificationSent = true;
          if (this.whatsappNotifications.isConfigured) {
            this.whatsappUrl = this.whatsappNotifications.createRegistrationUrl(registration);
          } else {
            this.whatsappConfigurationError = 'WhatsApp follow-up is not configured. Please contact Info\'sWorld directly.';
          }
        },
        error: error => {
          this.submitting = false;
          this.error = error instanceof EmailNotificationConfigurationError
            ? 'Registration email is not configured yet. Please contact Info\'sWorld directly or try again later.'
            : 'We could not deliver your registration notification. Your enquiry was not marked as submitted. Please try again or contact Info\'sWorld.';
        }
      });
  }

  private clearSubmissionStatusAfterEdit(): void {
    if (this.submittedRegistration) {
      const values = this.form.getRawValue();
      const unchanged = values.fullName.trim() === this.submittedRegistration.fullName
        && values.email.trim() === this.submittedRegistration.email
        && values.phone.trim() === this.submittedRegistration.phone
        && values.degree === this.submittedRegistration.degree
        && values.college.trim() === this.submittedRegistration.college
        && values.programmeType === this.submittedRegistration.programmeType
        && values.programme === this.submittedRegistration.programme
        && values.preferredContact === this.submittedRegistration.preferredContact;
      if (unchanged) {
        return;
      }

      this.submittedRegistration = null;
      this.emailNotificationSent = false;
      this.whatsappUrl = '';
      this.whatsappConfigurationError = '';
      this.error = '';
    }
  }
}
