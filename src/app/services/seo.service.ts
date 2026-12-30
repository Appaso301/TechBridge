import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Course } from '../models/course.model';
import { StructuredDataService } from './structured-data.service';

export interface SeoPageMetadata {
  title: string;
  description: string;
  organization?: boolean;
}

const CANONICAL_ORIGIN = 'https://www.infosworld.org';
const SOCIAL_IMAGE = `${CANONICAL_ORIGIN}/assets/images/Enroll%20and%20Get%20a%20Free%20Bonus.png`;

const COURSE_DESCRIPTIONS: Record<string, string> = {
  'aws-cloud-ai': 'Learn AWS Cloud Computing with AI in Pune at Info\'sWorld. Explore AWS infrastructure, compute, storage, networking and AI through a 40-hour practical course.',
  'microsoft-azure-cloud': 'Study Microsoft Azure Cloud in Pune with Info\'sWorld. Explore virtual machines, storage, networking, identity and AI services in a 40-hour practical course.',
  'data-science-ai': 'Learn Data Science with AI in Pune at Info\'sWorld. Study Python, data analysis, machine learning and deep learning through lessons and a capstone project.',
  'data-analytics': 'Build Data Analytics skills in Pune with Info\'sWorld. Practise Excel, SQL, Power BI and Python, create dashboards and present insights in a capstone project.',
  'generative-ai': 'Learn Generative AI in Pune at Info\'sWorld. Practise prompting, AI tools, LLM APIs, chatbots and RAG, then build and demonstrate a practical capstone project.',
  'python-full-stack': 'Study Python Full Stack Development in Pune with Info\'sWorld. Practise Python, Django, front-end, databases and APIs to build and deploy a complete web app.'
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  constructor(
    private readonly title: Title,
    private readonly meta: Meta,
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly structuredData: StructuredDataService
  ) {}

  setPage(metadata: SeoPageMetadata, path: string): void {
    const canonicalUrl = this.canonicalUrl(path);
    this.title.setTitle(metadata.title);
    this.meta.updateTag({ name: 'description', content: metadata.description });
    this.meta.updateTag({ name: 'robots', content: 'index,follow' });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Info\'sWorld' });
    this.meta.updateTag({ property: 'og:title', content: metadata.title });
    this.meta.updateTag({ property: 'og:description', content: metadata.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: SOCIAL_IMAGE });
    this.meta.updateTag({ property: 'og:image:alt', content: 'Info\'sWorld free English course bonus' });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: metadata.title });
    this.meta.updateTag({ name: 'twitter:description', content: metadata.description });
    this.meta.updateTag({ name: 'twitter:image', content: SOCIAL_IMAGE });
    this.setCanonical(canonicalUrl);

    const schemas: Record<string, unknown>[] = [this.breadcrumbSchema(canonicalUrl, metadata.title)];
    if (metadata.organization) {
      schemas.push({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'Info\'sWorld IT Services Pvt. Ltd.',
        url: `${CANONICAL_ORIGIN}/`,
        logo: `${CANONICAL_ORIGIN}/assets/images/Info%E2%80%99sworld%20Tech%20Education%20Logo.png`
      });
    }
    this.structuredData.set(schemas);
  }

  setCoursePage(course: Course, path: string): void {
    const standardTitle = `${course.title} Training in Pune | Info'sWorld`;
    const title = standardTitle.length < 50
      ? `Professional ${course.title} Training in Pune | Info'sWorld`
      : standardTitle;
    const metadata: SeoPageMetadata = {
      title,
      description: COURSE_DESCRIPTIONS[course.id] ?? 'Explore Info\'sWorld IT courses in Pune, including course topics, tools, eligibility and project work. Review each curriculum and registration detail.'
    };
    const canonicalUrl = this.canonicalUrl(path);
    this.setPage(metadata, path);
    this.structuredData.set([
      this.breadcrumbSchema(canonicalUrl, course.title, true),
      {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: course.title,
        description: metadata.description,
        url: canonicalUrl,
        provider: {
          '@type': 'Organization',
          name: 'Info\'sWorld IT Services Pvt. Ltd.',
          url: `${CANONICAL_ORIGIN}/`
        }
      }
    ]);
  }

  setNotFound(path: string): void {
    this.title.setTitle('Course Not Found | Info\'sWorld');
    this.meta.updateTag({ name: 'description', content: 'The requested course is not available from Info\'sWorld. Browse the current technology courses and programme information.' });
    this.meta.updateTag({ name: 'robots', content: 'noindex,follow' });
    this.setCanonical(this.canonicalUrl(path));
    this.structuredData.clear();
  }

  private canonicalUrl(path: string): string {
    const pathname = new URL(path, CANONICAL_ORIGIN).pathname;
    const normalizedPath = pathname.length > 1 ? pathname.replace(/\/+$/, '') : '/';
    return `${CANONICAL_ORIGIN}${normalizedPath}`;
  }

  private setCanonical(url: string): void {
    let canonical = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = this.document.createElement('link');
      canonical.rel = 'canonical';
      this.document.head.appendChild(canonical);
    }
    canonical.href = url;
  }

  private breadcrumbSchema(url: string, title: string, coursePage = false): Record<string, unknown> {
    const items = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${CANONICAL_ORIGIN}/` }
    ];
    if (coursePage) {
      items.push({ '@type': 'ListItem', position: 2, name: 'Training Programs', item: `${CANONICAL_ORIGIN}/training` });
      items.push({ '@type': 'ListItem', position: 3, name: title, item: url });
    } else if (url !== `${CANONICAL_ORIGIN}/`) {
      items.push({ '@type': 'ListItem', position: 2, name: title, item: url });
    }
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items
    };
  }
}
