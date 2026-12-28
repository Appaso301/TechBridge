import {
  AfterViewChecked,
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  PLATFORM_ID,
  ViewChild,
  inject
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { APP_CONFIG } from '../../core/app.config';
import { ChatbotMessage } from './chatbot-message.model';
import { ChatbotService } from './chatbot.service';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './chatbot.component.html',
  styleUrls: ['./chatbot.component.scss']
})
export class ChatbotComponent implements OnInit, AfterViewChecked {
  @ViewChild('messageList') private messageList?: ElementRef<HTMLElement>;

  readonly messages: ChatbotMessage[] = [];
  readonly whatsappNumber = APP_CONFIG.whatsappNumber;
  isOpen = false;
  isMinimized = false;
  isClosing = false;
  isLoading = true;
  isTyping = false;
  loadError = '';
  messageInput = '';
  private shouldScroll = false;
  private replyTimer?: ReturnType<typeof setTimeout>;
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);

  constructor(readonly chatbot: ChatbotService) {}

  ngOnInit(): void {
    this.chatbot.messages$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(messages => {
        this.messages.splice(0, this.messages.length, ...messages);
        this.shouldScroll = true;
      });
    if (isPlatformBrowser(this.platformId)) {
      this.loadKnowledgeBase();
    }
  }

  ngAfterViewChecked(): void {
    if (this.shouldScroll && this.messageList) {
      this.messageList.nativeElement.scrollTop = this.messageList.nativeElement.scrollHeight;
      this.shouldScroll = false;
    }
  }

  toggleChat(): void {
    this.isOpen = !this.isOpen;
    this.isMinimized = false;
    this.isClosing = false;
  }

  toggleMinimize(): void {
    this.isMinimized = !this.isMinimized;
  }

  closeChat(): void {
    if (this.isClosing) {
      return;
    }
    this.isClosing = true;
    setTimeout(() => {
      this.isOpen = false;
      this.isMinimized = false;
      this.isClosing = false;
    }, 160);
  }

  retryLoading(): void {
    this.loadKnowledgeBase();
  }

  submitMessage(text = this.messageInput): void {
    const query = text.trim();
    if (!query || this.isLoading || this.loadError || this.isTyping) {
      return;
    }

    const response = this.chatbot.submitUserMessage(query);
    this.messageInput = '';
    this.isTyping = true;
    this.shouldScroll = true;
    this.replyTimer = setTimeout(() => {
      this.isTyping = false;
      this.chatbot.addAssistantMessage(response);
    }, 500);
  }

  clearConversation(): void {
    if (this.replyTimer) {
      clearTimeout(this.replyTimer);
    }
    this.messageInput = '';
    this.isTyping = false;
    this.chatbot.clearConversation();
  }

  private loadKnowledgeBase(): void {
    this.isLoading = true;
    this.loadError = '';
    this.chatbot.loadKnowledgeBase()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: () => {
          this.isLoading = false;
        },
        error: error => {
          console.error('Unable to load the Info\'sWorld chatbot knowledge base.', error);
          this.isLoading = false;
          this.loadError = 'The Info\'sWorld assistant could not load its information. Please try again.';
        }
      });
  }
}
