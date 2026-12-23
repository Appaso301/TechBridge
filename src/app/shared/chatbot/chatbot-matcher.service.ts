import { Injectable } from '@angular/core';
import { ChatbotKnowledgeBase } from './chatbot-knowledge.model';

@Injectable({ providedIn: 'root' })
export class ChatbotMatcherService {
  private readonly confidenceThreshold = 0.55;
  private readonly stopWords = new Set([
    'a', 'about', 'am', 'an', 'and', 'are', 'can', 'do', 'does', 'for', 'how',
    'i', 'in', 'is', 'it', 'me', 'of', 'on', 'or', 'please', 'the', 'there',
    'to', 'what', 'when', 'where', 'which', 'who', 'with', 'you', 'your'
  ]);

  match(query: string, knowledgeBase: ChatbotKnowledgeBase): string {
    const normalizedQuery = this.normalize(query);
    if (!normalizedQuery) {
      return knowledgeBase.fallbackResponse;
    }

    if (this.isGreeting(normalizedQuery)) {
      return knowledgeBase.welcomeMessage;
    }

    if (this.isThankYou(normalizedQuery)) {
      return "You're welcome! Let me know if you have any other questions about Info'sWorld.";
    }

    const queryTokens = this.getMeaningfulTokens(normalizedQuery);
    if (queryTokens.length === 0) {
      return knowledgeBase.fallbackResponse;
    }

    const candidates = knowledgeBase.entries.map(entry => ({
      entry,
      questions: entry.questions.map(question => this.normalize(question)),
      phrases: [...entry.questions, ...entry.keywords]
        .map(phrase => this.normalize(phrase))
        .filter(Boolean)
    }));
    const exactQuestions = candidates.filter(candidate => candidate.questions.includes(normalizedQuery));
    if (exactQuestions.length === 1) {
      return exactQuestions[0].entry.answer;
    }
    if (exactQuestions.length > 1) {
      return knowledgeBase.fallbackResponse;
    }

    const exactPhrases = candidates.filter(candidate => candidate.phrases.includes(normalizedQuery));
    if (exactPhrases.length === 1) {
      return exactPhrases[0].entry.answer;
    }
    if (exactPhrases.length > 1 || queryTokens.length < 2) {
      return knowledgeBase.fallbackResponse;
    }

    let bestScore = 0;
    let secondBestScore = 0;
    let bestAnswer = knowledgeBase.fallbackResponse;

    for (const candidate of candidates) {
      const entryTokens = new Set(candidate.phrases.flatMap(phrase => this.getMeaningfulTokens(phrase)));
      const matchedTokens = queryTokens.filter(token =>
        Array.from(entryTokens).some(entryToken => this.tokensMatch(token, entryToken))
      );

      const coverage = matchedTokens.length / queryTokens.length;
      const precision = matchedTokens.length / Math.min(entryTokens.size, queryTokens.length + 2);
      const score = (coverage * 0.75) + (precision * 0.25);

      if (score > bestScore) {
        secondBestScore = bestScore;
        bestScore = score;
        bestAnswer = candidate.entry.answer;
      } else if (score > secondBestScore) {
        secondBestScore = score;
      }
    }

    return bestScore >= this.confidenceThreshold && bestScore - secondBestScore >= 0.08
      ? bestAnswer
      : knowledgeBase.fallbackResponse;
  }

  private normalize(value: string): string {
    return value
      .toLowerCase()
      .replace(/['’]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  private getMeaningfulTokens(value: string): string[] {
    return value.split(' ').filter(token => token.length > 1 && !this.stopWords.has(token));
  }

  private tokensMatch(queryToken: string, entryToken: string): boolean {
    if (queryToken === entryToken) {
      return true;
    }

    const allowedDistance = queryToken.length >= 8 ? 2 : queryToken.length >= 5 ? 1 : 0;
    return allowedDistance > 0 && this.editDistance(queryToken, entryToken) <= allowedDistance;
  }

  private editDistance(left: string, right: string): number {
    const distances = Array.from({ length: left.length + 1 }, (_, index) => [index]);
    for (let index = 0; index <= right.length; index += 1) {
      distances[0][index] = index;
    }

    for (let leftIndex = 1; leftIndex <= left.length; leftIndex += 1) {
      for (let rightIndex = 1; rightIndex <= right.length; rightIndex += 1) {
        const substitutionCost = left[leftIndex - 1] === right[rightIndex - 1] ? 0 : 1;
        distances[leftIndex][rightIndex] = Math.min(
          distances[leftIndex - 1][rightIndex] + 1,
          distances[leftIndex][rightIndex - 1] + 1,
          distances[leftIndex - 1][rightIndex - 1] + substitutionCost
        );
      }
    }

    return distances[left.length][right.length];
  }

  private isGreeting(query: string): boolean {
    return new Set([
      'hi', 'hello', 'hey', 'good morning', 'good afternoon', 'good evening',
      'hi there', 'hello there', 'hey there'
    ]).has(query);
  }

  private isThankYou(query: string): boolean {
    return new Set([
      'thanks', 'thank you', 'thanks a lot', 'thank you very much',
      'thanks so much', 'many thanks'
    ]).has(query);
  }
}
