import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent), title: 'Info\'sWorld | IT Training & Internships in Pune' },
  { path: 'about', loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent), title: 'About Us | Info\'sWorld' },
  { path: 'services', loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent), title: 'Our Services | Info\'sWorld' },
  { path: 'training', loadComponent: () => import('./features/training/training.component').then(m => m.TrainingComponent), title: 'Training Programs | Info\'sWorld' },
  { path: 'training/:courseId', loadComponent: () => import('./features/training/course-detail.component').then(m => m.CourseDetailComponent), title: 'Course Details | Info\'sWorld' },
  { path: 'internships', loadComponent: () => import('./features/internships/internships.component').then(m => m.InternshipsComponent), title: 'Internship Programs | Info\'sWorld' },
  { path: 'why-choose-us', loadComponent: () => import('./features/why-us/why-us.component').then(m => m.WhyUsComponent), title: 'Why Choose Info\'sWorld' },
  { path: 'register', loadComponent: () => import('./features/registration/registration.component').then(m => m.RegistrationComponent), title: 'Student Registration | Info\'sWorld' },
  { path: 'contact', loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent), title: 'Contact Us | Info\'sWorld' },
  { path: 'privacy-policy', loadComponent: () => import('./features/policies/privacy.component').then(m => m.PrivacyComponent), title: 'Privacy Policy | Info\'sWorld' },
  { path: 'terms-and-conditions', loadComponent: () => import('./features/policies/terms.component').then(m => m.TermsComponent), title: 'Terms & Conditions | Info\'sWorld' },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(APP_ROUTES)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
