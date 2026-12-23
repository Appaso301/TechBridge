import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { ChatbotKnowledgeBase } from './chatbot-knowledge.model';
import { ChatbotMessage, ChatbotMessageRole } from './chatbot-message.model';
import { ChatbotMatcherService } from './chatbot-matcher.service';

@Injectable({ providedIn: 'root' })
export class ChatbotService {
  private readonly knowledgeBasePath = 'assets/chatbot/knowledge-base.json';
  private readonly messagesSubject = new BehaviorSubject<ChatbotMessage[]>([]);
  private knowledgeBase?: ChatbotKnowledgeBase;
  private nextMessageId = 0;

  readonly messages$: Observable<ChatbotMessage[]> = this.messagesSubject.asObservable();

  constructor(
    private readonly http: HttpClient,
    private readonly matcher: ChatbotMatcherService
  ) {}

  get suggestedQuestions(): string[] {
    return this.knowledgeBase?.suggestedQuestions ?? [];
  }

  get hasUserMessage(): boolean {
    return this.messagesSubject.value.some(message => message.role === 'user');
  }

  loadKnowledgeBase(): Observable<ChatbotKnowledgeBase> {
    return this.http.get<ChatbotKnowledgeBase>(this.knowledgeBasePath).pipe(
      tap(knowledgeBase => {
        this.knowledgeBase = knowledgeBase;
        if (this.messagesSubject.value.length === 0) {
          this.messagesSubject.next([this.createMessage('assistant', knowledgeBase.welcomeMessage)]);
        }
      })
    );
  }

  submitUserMessage(query: string): string {
    if (!this.knowledgeBase) {
      throw new Error('The Info\'sWorld chatbot knowledge base has not loaded.');
    }

    this.addMessage('user', query);
    return this.matcher.match(query, this.knowledgeBase);
  }

  addAssistantMessage(text: string): void {
    this.addMessage('assistant', text);
  }

  clearConversation(): void {
    if (this.knowledgeBase) {
      this.messagesSubject.next([
        this.createMessage('assistant', this.knowledgeBase.welcomeMessage)
      ]);
    }
  }

  private addMessage(role: ChatbotMessageRole, text: string): void {
    this.messagesSubject.next([
      ...this.messagesSubject.value,
      this.createMessage(role, text)
    ]);
  }

  private createMessage(role: ChatbotMessageRole, text: string): ChatbotMessage {
    return {
      id: ++this.nextMessageId,
      role,
      text,
      timestamp: new Date()
    };
  }
}
