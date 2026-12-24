export type ChatbotCategory =
  | 'company-information'
  | 'it-services'
  | 'software-development'
  | 'technology-training'
  | 'internship-programs'
  | 'course-descriptions'
  | 'internship-eligibility'
  | 'internship-benefits'
  | 'registration-process'
  | 'contact-information'
  | 'course-fees-and-pricing'
  | 'frequently-asked-questions';

export interface ChatbotKnowledgeEntry {
  id: string;
  category: ChatbotCategory;
  questions: string[];
  keywords: string[];
  answer: string;
}

export interface ChatbotKnowledgeBase {
  welcomeMessage: string;
  suggestedQuestions: string[];
  fallbackResponse: string;
  entries: ChatbotKnowledgeEntry[];
}
