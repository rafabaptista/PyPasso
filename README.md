# PyPasso — Python do Zero ao Especialista

**PyPasso** is an interactive web application designed to teach Python programming in Brazilian Portuguese (`pt-BR`)—taking complete beginners who have never seen code before all the way to advanced and specialist-level Python concepts.

---

## What This App Does

- **18 Structured Lessons Across 5 Skill Levels**: Progressive curriculum covering *Primeiros Passos* (print, variables, data types, f-strings), *Decisões e Repetição* (`if/elif/else`, boolean logic, `for`, `while`), *Dados e Funções* (lists, dictionaries, functions, `try/except`), *Python Elegante e Objetos* (list comprehensions, `*args/**kwargs/lambda`, OOP classes, inheritance), and *Arquitetura Especialista* (generators with `yield`, closures & decorators).
- **Dynamic Learning Path**: An interactive 18-step isometric visual map on the home screen that tracks progress visually—completed lessons turn green, the current lesson is highlighted in yellow, and upcoming lessons remain grey.
- **Real In-Browser Python Execution**: Runs real Python code directly in the browser via Pyodide (WebAssembly) with a local fallback, zero installation required.
- **Interactive Concept Simulators & Annotated Examples**: Every lesson includes a hands-on visual simulator and clickable line-by-line code explanations.
- **Real-Time Automated Feedback & Beginner Guidance**:
  - Live structural checklist as you type.
  - Friendly syntax hint panel detecting common beginner mistakes in real time.
  - Python errors translated into plain Portuguese with actionable fix tips.
  - Automatic challenge verification tests and **PEP 8 Pythonic code coach** tips after passing a challenge.
- **More Explanation + Contextual Gemini Tutor Chat**: Each lesson features a **Mais explicação** panel with deeper conceptual breakdowns, 3 extra runnable examples (loadable into the editor in one click), common pitfalls, and an interactive Gemini chat grounded in the current lesson and optional editor code.
- **Code Editor with Copy to Clipboard**: Syntax-highlighted Python editor with line numbers, auto-indentation, `Ctrl + Enter` shortcut, and a one-click **Copiar código** button.
- **Free Playground (Laboratório)**: Open Python sandbox with ready-to-run starter templates.
- **Zero-Jargon Glossary (Glossário)** & **Progress Tracker (Progresso)**: Searchable Python dictionary with everyday analogies and persistent browser-saved progress (`localStorage`).
- **Light & Dark Mode**: Full dual-theme support with a header toggle and automatic preference persistence.

---

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Python Runtime**: Pyodide (WebAssembly) with local fallback interpreter
- **Backend & AI Tutor**: Node.js, Express (`server.ts`), `@google/genai` (`gemini-4-hydrogen`)

---

## Getting Started

### Prerequisites

- Node.js 22+
- A Gemini API key set in your environment (`GEMINI_API_KEY`) for the contextual lesson tutor chat (see `.env.example`).

### Run Locally

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

### Build for Production

```bash
npm run build
npm start
```
