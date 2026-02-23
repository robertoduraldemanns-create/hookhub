export type HookCategory =
  | "Security"
  | "Automation"
  | "Notifications"
  | "Formatting"
  | "Testing"
  | "SDK"
  | "Utilities";

export interface Hook {
  id: string;
  name: string;
  description: string;
  category: HookCategory;
  repoUrl: string;
}

export const hooks: Hook[] = [
  {
    id: "britfix",
    name: "Britfix",
    description: "Converts American English to British English automatically as files are written, with context-awareness for code files.",
    category: "Formatting",
    repoUrl: "https://github.com/Talieisin/britfix",
  },
  {
    id: "cc-notify",
    name: "CC Notify",
    description: "Desktop notifications for Claude Code events — alerts when input is needed or tasks complete.",
    category: "Notifications",
    repoUrl: "https://github.com/dazuiba/CCNotify",
  },
  {
    id: "cchooks",
    name: "cchooks",
    description: "Lightweight Python SDK with a clean API for writing and integrating hooks into codebases.",
    category: "SDK",
    repoUrl: "https://github.com/GowayLee/cchooks",
  },
  {
    id: "claude-hook-comms",
    name: "Claude Hook Comms",
    description: "Lightweight CLI for real-time communication between Claude Code sub-agents using hooks.",
    category: "Utilities",
    repoUrl: "https://github.com/aannoo/claude-hook-comms",
  },
  {
    id: "claude-code-hooks-sdk",
    name: "claude-code-hooks-sdk",
    description: "PHP SDK with a Laravel-inspired fluent API for creating structured hook responses.",
    category: "SDK",
    repoUrl: "https://github.com/beyondcode/claude-hooks-sdk",
  },
  {
    id: "claude-hooks",
    name: "claude-hooks",
    description: "TypeScript system for configuring and customizing Claude Code hooks with flexible interface options.",
    category: "Utilities",
    repoUrl: "https://github.com/johnlindquist/claude-hooks",
  },
  {
    id: "hooks-mastery",
    name: "Claude Code Hooks Mastery",
    description: "Complete hook lifecycle coverage with all 13 events, logging, intelligent TTS, and security enhancements.",
    category: "Automation",
    repoUrl: "https://github.com/disler/claude-code-hooks-mastery",
  },
  {
    id: "claude-code-showcase",
    name: "Claude Code Showcase",
    description: "Comprehensive example with auto-format, tests on file change, TypeScript type-checking, and branch protection.",
    category: "Testing",
    repoUrl: "https://github.com/ChrisWiles/claude-code-showcase",
  },
  {
    id: "claude-code-hooks-collection",
    name: "Claude Code Hooks Collection",
    description: "A growing collection of tested, documented hooks you can copy, paste, and customize.",
    category: "Utilities",
    repoUrl: "https://github.com/karanb192/claude-code-hooks",
  },
  {
    id: "claude-tools",
    name: "Claude Tools",
    description: "Utilities that use hooks to automatically improve the quality of information sent to Claude.",
    category: "Automation",
    repoUrl: "https://github.com/tarekziade/claude-tools",
  },
  {
    id: "claudekit",
    name: "ClaudeKit",
    description: "Toolkit of custom commands, hooks, and utilities for Claude Code.",
    category: "Utilities",
    repoUrl: "https://github.com/carlrannaberg/claudekit",
  },
  {
    id: "everything-claude-code",
    name: "Everything Claude Code",
    description: "Complete configs from an Anthropic hackathon winner — agents, skills, hooks, commands, rules, and MCP configurations.",
    category: "Automation",
    repoUrl: "https://github.com/affaan-m/everything-claude-code",
  },
];

export const categories: HookCategory[] = [
  "Automation",
  "Formatting",
  "Notifications",
  "SDK",
  "Security",
  "Testing",
  "Utilities",
];
