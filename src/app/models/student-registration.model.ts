export type RegistrationProgrammeType = 'Course' | 'Internship';

export type PreferredContactMethod = 'Email' | 'Phone Call' | 'WhatsApp';

export interface StudentRegistration {
  fullName: string;
  email: string;
  phone: string;
  degree: string;
  college: string;
  programmeType: RegistrationProgrammeType;
  programme: string;
  preferredContact: PreferredContactMethod | '';
  registrationDateTime: string;
}
