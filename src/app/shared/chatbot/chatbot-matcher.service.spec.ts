import { ChatbotKnowledgeBase } from './chatbot-knowledge.model';
import { ChatbotMatcherService } from './chatbot-matcher.service';

describe('ChatbotMatcherService', () => {
  let matcher: ChatbotMatcherService;
  const knowledgeBase: ChatbotKnowledgeBase = {
    welcomeMessage: "Hello! Welcome to Info'sWorld! How can I help you today?",
    suggestedQuestions: [],
    fallbackResponse: "Sorry, I don't have that information right now. Please contact the Info'sWorld team for assistance.",
    entries: [
      {
        id: 'courses',
        category: 'technology-training',
        questions: ['What courses are available?'],
        keywords: ['training programs', 'course list'],
        answer: 'The courses include cloud, data, AI, and Python Full Stack training.'
      },
      {
        id: 'contact',
        category: 'contact-information',
        questions: ['How can I contact Info\'sWorld?'],
        keywords: ['phone', 'email', 'WhatsApp'],
        answer: 'Call or email Info\'sWorld.'
      },
      {
        id: 'course-fees',
        category: 'course-fees-and-pricing',
        questions: ['What are the course fees?'],
        keywords: ['course fees', 'all course fees'],
        answer: 'Here is the full course fee list.'
      },
      {
        id: 'course-fee-java-full-stack',
        category: 'course-fees-and-pricing',
        questions: ['How much does Java Full Stack cost?'],
        keywords: ['Java Full Stack fee', 'Java Full Stack price'],
        answer: 'Java Full Stack costs ₹24,999.'
      }
    ]
  };

  beforeEach(() => {
    matcher = new ChatbotMatcherService();
  });

  it('answers greetings and thanks without searching the knowledge base', () => {
    expect(matcher.match('Good morning!', knowledgeBase)).toBe(knowledgeBase.welcomeMessage);
    expect(matcher.match('Thanks!', knowledgeBase)).toContain("You're welcome");
    expect(matcher.match('Thank you very much.', knowledgeBase)).toContain("You're welcome");
  });

  it('matches punctuation, alternate wording, and a misspelled course question', () => {
    expect(matcher.match('What courses are available?', knowledgeBase)).toContain('cloud, data');
    expect(matcher.match('what cours are availble', knowledgeBase)).toContain('cloud, data');
  });

  it('returns a single course fee for a course-specific query', () => {
    expect(matcher.match('Java Full Stack fee', knowledgeBase)).toBe('Java Full Stack costs ₹24,999.');
    expect(matcher.match('What are the course fees?', knowledgeBase)).toBe('Here is the full course fee list.');
  });

  it('returns the verified fallback when the query has insufficient matching evidence', () => {
    expect(matcher.match('Tell me about spacecraft engines', knowledgeBase)).toBe(knowledgeBase.fallbackResponse);
  });
});
