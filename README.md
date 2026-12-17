# Full-Stack Interview Prep

A mobile-first, VS Code Dark+ styled full-stack interview question bank with 75 bilingual (EN / 中文) questions.

## Categories

- React (10): Hooks & rules, useEffect, useMemo/useCallback, useRef, re-renders, keys, setState/batching, class vs function, virtual DOM/Fiber, stale closures
- JavaScript (5): event loop, closures, debounce/throttle, Promises/async, deep clone
- Browser & CSS (6): XSS/CSRF, CORS, HTTP caching & status codes, reflow/repaint, Flexbox/box-sizing, rendering pipeline
- FastAPI & Backend (10): ASGI/Uvicorn/async, params & Pydantic, Depends, sync vs async, auth/JWT, REST design, SQLAlchemy/Alembic, background tasks, testing, deployment
- AI Agent Development (10): agent vs workflow, tool calling, RAG, MCP, memory, SSE streaming, evaluation, guardrails, ReAct/planning patterns, fallback & cost control
- Database & Deployment (6): SQL vs NoSQL, indexes & slow queries, transactions/isolation, Redis caching, message queues, Docker/Nginx/CI-CD
- Testing & QA (8): test pyramid, frontend testing (Vitest/RTL), React component/hook testing, backend API testing, mocks/stubs/fakes, test case design, Playwright/Cypress E2E, performance/load testing
- Projects & Scenarios (4): approval workflow design, large forms/tables, high-frequency real-time rendering, production troubleshooting
- Behavioral & HR (16): self-intro, why company, hardest problem, greatest achievement, failure, disagreement, career plan, salary, strengths/weaknesses, pressure, prioritization, unclear requirements, etc.

## Features

- Flashcard flow: answers stay hidden until you click "Show Answer"; navigating resets the answer
- Bilingual: one-click EN / 中文 switch for questions, answers, and UI
- Mastery tracking: mark questions as mastered; progress saved in localStorage
- Question menu grouped by category, random question, keyboard shortcuts (`←` / `→` / `Space`)
- Mobile-first: sticky top bar, fixed bottom navigation, large touch targets, safe-area support

## Run

```bash
npm install
npm run dev
```
