# Info'sWorld Chatbot

## Architecture

The chatbot is a frontend-only Angular 16 standalone component mounted once in the root layout. `ChatbotComponent` renders the responsive widget, `ChatbotService` loads the local knowledge base and manages in-memory conversation state, and `ChatbotMatcherService` handles greetings and score-based answer selection. `ChatbotMessage` and the knowledge-base interfaces keep messages and entries typed.

The knowledge base is fetched from `src/assets/chatbot/knowledge-base.json` using Angular `HttpClient`. No backend, database, external chatbot service, or AI API is used. If loading fails, the widget shows an error and a retry action. The conversation is kept in memory only: message text is not written to browser storage, avoiding unnecessary retention of potentially personal questions.

## Knowledge-base structure

The JSON root has:

- `welcomeMessage`: the opening message shown in the chat.
- `suggestedQuestions`: prompts displayed before a visitor sends a message.
- `fallbackResponse`: exact response for unknown or low-confidence queries.
- `entries`: answer records with `id`, one of the typed `category` values, question variations, `keywords`, and an `answer`.

Keep answers grounded in approved Info'sWorld website content. Do not add unverified course fees, internship duration, placement guarantees, addresses, or services. When information is unavailable, retain the configured fallback.

## Adding questions and answers

Add an entry to `entries` in `src/assets/chatbot/knowledge-base.json`. Give it a unique `id`, an existing category, several natural question variations, specific keywords, and one concise verified answer. For a new category, update the `ChatbotCategory` union in `src/app/shared/chatbot/chatbot-knowledge.model.ts`. Add common wording and misspellings only when they remain unambiguous.

For course fees, keep a separate entry and concise answer for each course, and reserve the general fee entry for questions about the complete fee list. This lets course-name keywords select one course's price rather than the full list.

Change the welcome text and opening prompts directly in `welcomeMessage` and `suggestedQuestions`. Knowledge entries are not automatically displayed as suggested buttons; add a question to `suggestedQuestions` when it should appear in the opening UI.

## Matching and confidence

Queries are lowercased, punctuation is removed, whitespace is normalized, and apostrophes are ignored. Greeting and thank-you phrases are handled directly. Exact question or unique phrase matches are preferred. Other queries are scored against each entry using meaningful-token coverage, a precision term, and limited edit-distance matching for longer words, which also tolerates common singular/plural variations. Short ambiguous queries and near-tied results fall back rather than guessing. Otherwise, the highest-scoring answer is returned only when its score reaches the `0.55` confidence threshold.

The threshold and normalization rules live in `ChatbotMatcherService`. Keep question and keyword phrases specific to reduce ambiguous matches. The matcher tests cover greetings, thanks, punctuation, an alternate/misspelled question, and low-confidence fallbacks.

## UI customization

Edit `chatbot.component.html` and `chatbot.component.scss` for layout and styling. The component uses the site's navy/blue theme and is included once in `app.component.html`. Its WhatsApp link uses the verified number in `src/app/core/app.config.ts`; Contact Us and Student Registration links use the existing `/contact` and `/register` routes.

## Testing

Run the focused Angular matcher tests with `npm test -- --watch=false --include='**/chatbot-matcher.service.spec.ts'`. Run the production build with `npm run build`. Manually verify the widget on desktop and mobile, including open, minimize, close, clear, suggestions, send/Enter, loading/error handling, contact links, and scrolling.
