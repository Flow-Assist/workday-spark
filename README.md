# AI Workplace Productivity Assistant

A modern, responsive web app that helps professionals automate everyday workplace tasks with AI: writing emails, prioritising work, researching topics and chatting with an assistant.

**Live app:** https://sparkwise-workday-companion.lovable.app

## Table of contents

- [Project overview](#project-overview)
- [Features](#features)
- [Technologies and tools](#technologies-and-tools)
- [Setup instructions](#setup-instructions)
- [Project structure](#project-structure)
- [Responsible AI](#responsible-ai)

## Project overview

AI Workplace Productivity Assistant is a SaaS-style dashboard with four AI tools, reached from a collapsible sidebar. Each tool sends a structured prompt to an AI model and streams the answer back as it is written, so every response is generated for the user's own input rather than taken from a template.

The app is deliberately lightweight:

- No sign-in and no user accounts.
- No database, and nothing is saved between visits. Closing the tab clears the work.
- Every AI result can be edited, copied or regenerated before it is used.
- A Responsible AI notice is shown on every page.

The look is clean and professional, built around an orange-to-pink brand gradient.

## Features

### Dashboard

- Overview page with a card for each tool and a short description of what it does.
- Highlights of how the app works: real AI responses, always editable, nothing stored.

### Smart Email Generator (`/email`)

- Form with recipient, purpose, tone and key points.
- Five tones: Professional, Friendly, Formal, Persuasive and Apologetic.
- Produces a complete, ready-to-send email with a subject line, greeting, body and sign-off.
- Uses `[square brackets]` for details the sender still has to fill in, instead of inventing facts.

### Task Prioritiser (`/tasks`)

- Paste a to-do list, with optional context about the day or week.
- Ranks every task using the Eisenhower matrix (urgency and importance).
- Labels each task as Do first, Schedule, Delegate, or Drop or defer, with a one-sentence reason.
- Ends with a short suggested plan for what to tackle now and what can wait.

### AI Research Assistant (`/research`)

- Accepts either a topic or the pasted text of an article.
- Three depth levels: Brief, Standard and Detailed.
- Returns a summary, key insights, practical recommendations and a note on limitations to verify.

### AI Chat (`/chat`)

- Conversational workplace assistant for writing, planning, meetings, brainstorming and communication.
- Replies stream in as they are written and are formatted with lists, bold text and tables where helpful.
- Keeps the conversation going for the current visit only.

### Across the whole app

- **Sidebar navigation** that collapses to icons on desktop and opens as a slide-out menu on phones.
- **Responsive design** for phone, tablet and desktop.
- **Structured AI prompts**: each tool has its own prompt with a role, task, rules and exact output format.
- **Editable AI outputs**: results appear in an editable box with Copy and Regenerate buttons.
- **Streaming responses**: text appears as the model writes it.
- **Clear error messages** when the AI service is busy, out of credits or unavailable.
- **Input limits** that keep requests to a sensible size.
- **Responsible AI disclaimer** in the footer of every page.

## Technologies and tools

| Area | Technology |
| --- | --- |
| Framework | [TanStack Start](https://tanstack.com/start) with [TanStack Router](https://tanstack.com/router) (file-based routing) |
| UI library | [React 19](https://react.dev) |
| Language | [TypeScript](https://www.typescriptlang.org) |
| Build tool | [Vite](https://vite.dev) |
| Styling | [Tailwind CSS v4](https://tailwindcss.com) with custom orange-pink brand tokens |
| Components | [shadcn/ui](https://ui.shadcn.com) built on [Radix UI](https://www.radix-ui.com) |
| Icons | [Lucide](https://lucide.dev) |
| AI | [Lovable AI Gateway](https://lovable.dev) through `@lovable.dev/ai-gateway` |
| Chat interface | AI Elements components with [Streamdown](https://streamdown.ai) for Markdown rendering |
| Validation | [Zod](https://zod.dev) |
| Notifications | [Sonner](https://sonner.emilkowal.ski) |
| Testing | [Vitest](https://vitest.dev) and [React Testing Library](https://testing-library.com) |
| Code quality | [ESLint](https://eslint.org) and [Prettier](https://prettier.io) |
| Built and hosted with | [Lovable](https://lovable.dev) |

## Setup instructions

### Prerequisites

- [Node.js](https://nodejs.org) 20 or later
- [npm](https://www.npmjs.com) (comes with Node.js) or [Bun](https://bun.sh)
- A Lovable AI Gateway key, used by the AI tools

### 1. Clone the repository

```sh
git clone <this-repository-url>
cd <repository-name>
```

### 2. Install dependencies

```sh
npm install
```

or, with Bun:

```sh
bun install
```

### 3. Add the AI key

The AI tools need the `LOVABLE_API_KEY` environment variable. It is provided automatically when the app runs in Lovable. To run the app on your own computer, create a file named `.env` in the project root:

```sh
LOVABLE_API_KEY=your_key_here
```

Do not commit this file. Without the key the pages still load, but generating a response shows an error.

### 4. Start the app

```sh
npm run dev
```

Open the address shown in the terminal.

### Other commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the app in development mode |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run test` | Run the tests once |
| `npm run test:watch` | Run the tests in watch mode |
| `npm run lint` | Check the code with ESLint |
| `npm run format` | Format the code with Prettier |

## Project structure

```text
src/
├── components/
│   ├── ai-elements/         Chat interface building blocks
│   ├── ui/                  shadcn/ui components
│   ├── ai-disclaimer.tsx    Responsible AI footer
│   ├── app-sidebar.tsx      Sidebar navigation
│   ├── output-panel.tsx     Editable result box with Copy and Regenerate
│   └── tool-page.tsx        Shared layout for the form tools
├── hooks/
│   └── use-ai-generation.ts Sends a request and streams the result
├── lib/
│   ├── ai-prompts.server.ts Structured prompt for each tool
│   ├── ai-schema.ts         Request shape and input limits
│   └── ai-client.ts         Helper for calling the AI endpoint
├── routes/
│   ├── __root.tsx           App shell with sidebar and disclaimer
│   ├── index.tsx            Dashboard
│   ├── email.tsx            Email Generator
│   ├── tasks.tsx            Task Prioritiser
│   ├── research.tsx         Research Assistant
│   ├── chat.tsx             AI Chat
│   └── api/ai.ts            Endpoint that calls the AI model
└── styles.css               Theme, brand colours and gradients
```

## Responsible AI

> AI-generated content may be inaccurate. Review before use and do not enter confidential information.

The assistant is instructed not to invent facts, names, figures or sources, and to say when it is unsure. It is a productivity aid and does not replace professional legal, medical or financial advice.

---

Built with [Lovable](https://lovable.dev).
