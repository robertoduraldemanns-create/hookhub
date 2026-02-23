# HookHub — MVP Spec

## Context

HookHub is a directory for discovering open-source Claude Code hooks. Claude Code hooks are shell commands or LLM prompts that run automatically at specific points in Claude Code's lifecycle (e.g., before/after tool use, session start/end, notifications). There's a growing ecosystem of community hooks on GitHub but no central place to browse them. HookHub fills that gap.

This is the MVP — display-only. No auth, no submissions, no API. Just a static catalog rendered from a local data file.

---

## Data Model

Each hook is a plain object in `data/hooks.ts`:

```ts
export interface Hook {
  id: string;           // unique slug, e.g. "britfix"
  name: string;         // display name, e.g. "Britfix"
  description: string;  // one-liner describing what the hook does
  category: HookCategory;
  repoUrl: string;      // GitHub repo link
}

export type HookCategory =
  | "Security"
  | "Automation"
  | "Notifications"
  | "Formatting"
  | "Testing"
  | "SDK"
  | "Utilities";
```

### Seed Data (from research)

| Name | Category | Description | Repo |
|------|----------|-------------|------|
| Britfix | Formatting | Converts American English to British English automatically as files are written | https://github.com/Talieisin/britfix |
| CC Notify | Notifications | Desktop notifications for Claude Code events — alerts when input is needed or tasks complete | https://github.com/dazuiba/CCNotify |
| cchooks | SDK | Lightweight Python SDK with a clean API for writing and integrating hooks | https://github.com/GowayLee/cchooks |
| Claude Hook Comms | Utilities | Lightweight CLI for real-time communication between Claude Code sub-agents using hooks | https://github.com/aannoo/claude-hook-comms |
| claude-code-hooks-sdk | SDK | PHP SDK with a Laravel-inspired fluent API for creating structured hook responses | https://github.com/beyondcode/claude-hooks-sdk |
| claude-hooks | Utilities | TypeScript system for configuring and customizing hooks with flexible interface options | https://github.com/johnlindquist/claude-hooks |
| Claude Code Hooks Mastery | Automation | Complete hook lifecycle coverage with all 13 events, logging, TTS, and security | https://github.com/disler/claude-code-hooks-mastery |
| Claude Code Showcase | Testing | Comprehensive example with auto-format, tests on file change, type-checking, branch protection | https://github.com/ChrisWiles/claude-code-showcase |
| Claude Code Hooks Collection | Utilities | A growing collection of tested, documented hooks — copy, paste, customize | https://github.com/karanb192/claude-code-hooks |
| Claude Tools | Automation | Utilities that use hooks to automatically improve quality of info sent to Claude | https://github.com/tarekziade/claude-tools |
| ClaudeKit | Utilities | Toolkit of custom commands, hooks, and utilities for Claude Code | https://github.com/carlrannaberg/claudekit |
| Everything Claude Code | Automation | Complete configs from an Anthropic hackathon winner — agents, skills, hooks, commands, rules | https://github.com/affaan-m/everything-claude-code |

---

## Pages & Components

### Single page: `/` (Home)

**Layout:**
- Header with logo/title "HookHub" and subtitle "Discover open-source Claude Code hooks"
- Category filter bar (pill/chip buttons to filter by category, "All" selected by default)
- Responsive grid of hook cards (3 cols desktop, 2 cols tablet, 1 col mobile)

### Components to create:

1. **`components/Header.tsx`** — Logo, title, subtitle
2. **`components/CategoryFilter.tsx`** — Row of clickable category pills with "All" option
3. **`components/HookCard.tsx`** — Card displaying hook name, category badge, description, and link to repo
4. **`components/HookGrid.tsx`** — Grid container that maps over filtered hooks and renders HookCards
5. **`data/hooks.ts`** — Hook type definitions and seed data array

### HookCard design:
- Hook name (bold heading)
- Category badge (colored pill)
- Description text (1-2 lines)
- "View on GitHub" link/button → opens repo in new tab

---

## Files to modify/create

| Action | File | Purpose |
|--------|------|---------|
| Create | `data/hooks.ts` | Type definitions + seed data |
| Create | `components/Header.tsx` | Page header |
| Create | `components/CategoryFilter.tsx` | Category filter pills |
| Create | `components/HookCard.tsx` | Individual hook card |
| Create | `components/HookGrid.tsx` | Grid layout + filtering logic |
| Modify | `app/page.tsx` | Replace boilerplate with HookHub layout |
| Modify | `app/globals.css` | Add any needed custom styles (minimal — mostly Tailwind) |
| Modify | `app/layout.tsx` | Update metadata (title, description) |

---

## Tech decisions

- **No database** — hooks live in a static TypeScript file. Good enough for MVP.
- **Client-side filtering** — `useState` for selected category, filter in the component. No server actions needed.
- **Tailwind only** — no additional UI libraries.
- **No routing** — single page app for now.

---

## Verification

1. Run `npm run dev` and open `http://localhost:3000`
2. Confirm the grid of 12 hooks displays correctly
3. Click each category filter — only matching hooks should show
4. Click "All" — all hooks show again
5. Click "View on GitHub" on a card — repo opens in new tab
6. Resize browser — grid should be responsive (3→2→1 columns)
7. Run `npm run build` to verify no build errors
8. Run `npm run lint` to verify no lint errors
