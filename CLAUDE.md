# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Dev Commands

```bash
npm run dev          # Start dev server at http://localhost:8080
npm run build        # Production build
npm run build:dev    # Development build
npm run lint         # ESLint
npm run test         # Vitest (single run)
npm run test:watch   # Vitest watch mode
npm run preview      # Preview production build locally
```

Deploy a Supabase Edge Function:
```bash
supabase functions deploy ai-interview
supabase functions deploy generate-study
supabase functions deploy study-chat
```

Set secrets on the Edge Functions (run once per environment):
```bash
supabase secrets set GEMINI_API_KEY=<key>
supabase secrets set LOVABLE_API_KEY=<key>   # required for study-chat only
```

## Architecture

**Frontend:** React 18 + Vite SPA, TypeScript, Tailwind CSS, shadcn/ui (Radix UI primitives), Framer Motion for page transitions, TanStack Query for server state.

**Backend:** Supabase — Auth (email/password), database (typed via `src/integrations/supabase/types.ts`), and three Deno Edge Functions.

**AI layer:** Edge Functions call Google Gemini 2.0 Flash directly via the REST API (`generativelanguage.googleapis.com`). Structured JSON output is enforced through Gemini's `responseSchema` / `responseMimeType: "application/json"`. The `study-chat` function instead routes through a Lovable AI gateway and streams SSE.

**Mobile:** Capacitor is configured for Android and iOS targets (see `@capacitor/*` deps). The Navbar uses `env(safe-area-inset-top)` for notch-aware layout.

## Routes

Defined in `src/App.tsx`. All routes are wrapped in `AnimatedPage` (Framer Motion) and composed under `AuthProvider`:

| Path | Page |
|---|---|
| `/` | Landing / hero (`Index`) |
| `/interviews` | Interview coach (`InterviewMode`) |
| `/sets` | Saved study sets (`MyStudySets`) |
| `/study` | Flashcards + quiz + chat (`Study`) |
| `/login`, `/signup` | Auth pages |

## Edge Functions

All three functions live under `supabase/functions/` and run on Deno. They share the same CORS header pattern and validate the Supabase publishable key from the `apikey` header before processing requests.

**`ai-interview`** — dispatches on `action`:
- `generate_question`: requires `topic`, `category`, `difficulty`, `roleLevel` → returns `{ question, expectedPoints, hint }`
- `evaluate_answer`: requires the above plus `question` and `answer` → returns `{ score, strengths, weaknesses, missingPoints, improvedAnswer, followUpQuestion }`

Falls back gracefully on the client side: `InterviewMode.tsx` catches Edge Function errors and uses static questions from `src/lib/study-progress.ts` + local scoring.

**`generate-study`** — dispatches on `type`:
- `flashcards` → returns `{ cards: [{front, back}] }` (8 cards)
- `quiz` → returns `{ questions: [{question, options, correct}] }` (5 questions)

Called directly via `fetch` in `FlashcardsView.tsx` and `QuizView.tsx` (not through the Supabase JS client), passing `VITE_SUPABASE_PUBLISHABLE_KEY` as a Bearer token.

**`study-chat`** — streaming SSE tutor chat routed through the Lovable AI gateway using `google/gemini-3-flash-preview`.

## i18n System

Languages: `en`, `he` (RTL), `ar` (RTL), `es`, `fr`.

All UI strings live in `src/lib/translations.ts` as a single deeply-typed `translations` object. The `LanguageProvider` in `src/contexts/language-context.tsx` persists the choice in `localStorage` under `app-language` and sets `document.documentElement.dir` and `lang` on every change.

Consume translations with the `useLanguage()` hook:
```ts
const { t, dir, language, setLanguage } = useLanguage();
// t is typed as typeof translations.en
```

When adding a new UI string, add it to **all five** language entries in `translations.ts` simultaneously.

## Theme System

`next-themes` (`ThemeProvider` in `src/main.tsx`) toggles the `class` attribute on `<html>`. Dark/light palettes are defined as CSS custom properties in `src/index.css` under `:root` and `.dark`. All Tailwind color tokens (`primary`, `card`, `muted`, etc.) reference these HSL variables. Fonts are DM Sans (body) and DM Serif Display (display/`font-display`), loaded from Google Fonts.

## Environment Variables

Required in `.env` (frontend, prefix `VITE_`):
```
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
```

Required as Supabase secrets (Edge Functions, set via `supabase secrets set`):
```
GEMINI_API_KEY          # used by ai-interview and generate-study
LOVABLE_API_KEY         # used by study-chat
```

## Key Conventions

- **Path alias:** `@/` maps to `src/`. Always use it for imports inside `src/`.
- **Supabase client:** import from `@/integrations/supabase/client` — never instantiate a second client.
- **Auth:** consume via `useAuth()` hook (`src/hooks/use-auth.ts`) which reads from `AuthContext`. Do not call `supabase.auth` directly in components.
- **Countdown timers:** `useCountdown` hook (`src/hooks/use-countdown.ts`) + `CountdownTimer` component are used on flashcards (15 s), quiz questions (30 s), and interview answers (120 s). The callback fires automatically on timeout.
- **Fallback resilience:** both `InterviewMode` and `FlashcardsView`/`QuizView` must handle Edge Function failures gracefully — show a notice, fall back to local data, never crash.
- **Static interview data:** `src/lib/study-progress.ts` exports `studySets`, `weakQuestions`, and `interviewQuestions` (used as the offline fallback pool for `InterviewMode`).
- **Gemini schema enforcement:** always pass `responseMimeType: "application/json"` and a `responseSchema` to Gemini calls to get reliable structured output. Temperature is kept low (0.35–0.4) for factual content.
- **No test files yet:** the test runner (Vitest + Testing Library) is configured but no tests exist. New features should add tests under `src/__tests__/` or co-located `*.test.tsx` files.
