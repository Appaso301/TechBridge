export type ChatbotMessageRole = 'user' | 'assistant';

export interface ChatbotMessage {
  id: number;
  role: ChatbotMessageRole;
  text: string;
  timestamp: Date;
}
