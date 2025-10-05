# React + TypeScript + Vite Chat Example

This is a minimal **React + TypeScript + Vite** project demonstrating a chat interface with AI-like responses using mock data. It’s designed to be **extensible**, allowing you to add new dialogs, message types, and integrate real AI APIs in the future.

---

## Features

- Interactive chat with **AI responses** (mocked)
- **Dynamic dialog titles** based on user input
- **Markdown-based message rendering** with tables and formatting
- Modular React components: \`ChatWindow\`, \`MessageBubble\`, \`MessageInput\`
- Extensible **keyword mapping** to easily add new dialogs
- Scrollable chat window with automatic scroll-to-bottom behavior
- Supports **3 dialogs** as per the design mock:
  1. Plan my day
  2. Q2 P&L Summary
  3. Sales Breakdown

---

## Steps to run the project

1. Install dependencies:  
\`\`\`bash
npm i
\`\`\`

2. Start the development server:  
\`\`\`bash
npm run dev
\`\`\`

3. Open your browser and go to: [http://localhost:5173/](http://localhost:5173/)

---

## How the design supports extensibility

1. **Modular components**  
   Components are independent, making it easy to replace or enhance functionality without affecting the whole app.

2. **Centralized response logic**  
   All AI responses are defined in \`mockResponses.ts\`, separated from UI rendering. Adding new dialogs or updating responses is straightforward.

3. **Keyword-based dialog matching**  
   Dialogs use a \`dialogKeywords\` object to detect user intent. You can add new dialogs by simply adding new keyword arrays and response mappings.

4. **Markdown-based rendering**  
   Using \`ReactMarkdown\` allows rich content (bold, tables, line breaks) without modifying UI logic. Future message types can be added easily.

5. **Automatic dialog titles**  
   \`getDialogTitle\` dynamically assigns dialog titles based on the message content. Adding a new dialog automatically updates the title system.

6. **Future AI integration ready**  
   \`getMockResponse\` can be replaced with a real AI API call without refactoring UI components.

**Result:**  
The project can scale effortlessly with new dialogs, message types, or AI integrations, keeping existing code stable and maintainable.

---

## Supported Dialogs & Example Queries

The application currently supports **three dialogs**, matching the design mock:

1. **Plan my day**  
   - Example user query:  
     \`\`\`
     Hi, I need some help planning my day.
     \`\`\`

2. **Q2 P&L Summary**  
   - Example user query:  
     \`\`\`
     Can you summarize my Q2 P&L?
     \`\`\`

3. **Sales Breakdown**  
   - Example user query:  
     \`\`\`
     Can you give me a breakdown of this month’s sales?
     \`\`\`

Each dialog responds with either options for further action (e.g., “Schedule” or “To-do list”) or detailed content formatted in Markdown, including tables and lists.

---

## Extending the project

1. **Add a new dialog**  
   - Add new keywords to \`dialogKeywords\`.
   - Add corresponding response logic in \`getMockResponse\`.
   - Add a new condition in \`getDialogTitle\` for automatic title detection.

2. **Support new message types**  
   - Extend \`ReactMarkdown\` components or create a new component for custom content like charts or images.

3. **Integrate real AI**  
   - Replace \`getMockResponse\` with an API call to a real AI backend.

---