import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

export const APP_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent),
    data: {
      seo: {
        title: 'IT Training Courses & Internships in Pune | Info\'sWorld',
        description: 'Explore IT courses and hands-on internships in Pune with Info\'sWorld. Build skills through guided learning, practical projects and career-focused support.',
        organization: true
      }
    }
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent),
    data: {
      seo: {
        title: 'About Info\'sWorld | Technology Training Institute Pune',
        description: 'Learn about Info\'sWorld IT Services in Pune, our practical training approach, and how guided projects help students develop technology skills for their careers.'
      }
    }
  },
  {
    path: 'services',
    loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent),
    data: {
      seo: {
        title: 'IT Training & Career Services in Pune | Info\'sWorld',
        description: 'Explore IT training and internship services in Pune from Info\'sWorld, with hands-on courses, project guidance and practical learning for technology careers.'
      }
    }
  },
  {
    path: 'training',
    loadComponent: () => import('./features/training/training.component').then(m => m.TrainingComponent),
    data: {
      seo: {
        title: 'Professional IT Courses in Pune | Info\'sWorld Training',
        description: 'Compare IT courses at Info\'sWorld in Pune. Study cloud, AI, data and full-stack development through guided modules, hands-on labs and capstone projects.'
      }
    }
  },
  {
    path: 'training/:courseId',
    loadComponent: () => import('./features/training/course-detail.component').then(m => m.CourseDetailComponent),
    data: {
      seo: {
        title: 'Professional IT Course Details in Pune | Info\'sWorld',
        description: 'Explore Info\'sWorld IT courses in Pune, including course topics, tools, eligibility and project work. Review each curriculum and registration detail.'
      }
    }
  },
  {
    path: 'internships',
    loadComponent: () => import('./features/internships/internships.component').then(m => m.InternshipsComponent),
    data: {
      seo: {
        title: 'Technology Internships for Students in Pune | Info\'sWorld',
        description: 'Explore technology internships in Pune for BCS and BCA students. Build project experience in development, data, cloud, cybersecurity and Linux with Info\'sWorld.'
      }
    }
  },
  {
    path: 'why-choose-us',
    loadComponent: () => import('./features/why-us/why-us.component').then(m => m.WhyUsComponent),
    data: {
      seo: {
        title: 'Why Choose Info\'sWorld for IT Training in Pune Today',
        description: 'See how Info\'sWorld combines structured technology lessons, practical labs, mentoring and project work to help students build useful skills and confidence.'
      }
    }
  },
  {
    path: 'register',
    loadComponent: () => import('./features/registration/registration.component').then(m => m.RegistrationComponent),
    data: {
      seo: {
        title: 'Student Registration for Courses & Internships | Info\'sWorld',
        description: 'Register your interest in Info\'sWorld IT courses or internships in Pune. Share your programme preferences and our team can follow up about next steps.'
      }
    }
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent),
    data: {
      seo: {
        title: 'Contact Info\'sWorld | IT Course & Internship Help in Pune',
        description: 'Contact Info\'sWorld in Pune for IT course, internship and registration guidance. Send an enquiry or use the verified contact details to reach our team.'
      }
    }
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./features/policies/privacy.component').then(m => m.PrivacyComponent),
    data: {
      seo: {
        title: 'Privacy Policy | Info\'sWorld Website & Registration',
        description: 'Read the Info\'sWorld privacy policy to learn how submitted details are used for enquiries, how follow-up works, and how aggregate website visits are counted.'
      }
    }
  },
  {
    path: 'terms-and-conditions',
    loadComponent: () => import('./features/policies/terms.component').then(m => m.TermsComponent),
    data: {
      seo: {
        title: 'Terms & Conditions | Info\'sWorld Courses & Internships',
        description: 'Review Info\'sWorld course and internship terms, including programme information, certification details and what submitting a registration enquiry means.'
      }
    }
  },
  { path: '**', redirectTo: '', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(APP_ROUTES)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
