import { Hook } from "@/data/hooks";

const categoryColors: Record<string, string> = {
  Automation: "bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300",
  Formatting: "bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300",
  Notifications: "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300",
  SDK: "bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300",
  Security: "bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300",
  Testing: "bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300",
  Utilities: "bg-zinc-100 text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300",
};

interface HookCardProps {
  hook: Hook;
}

export default function HookCard({ hook }: HookCardProps) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-2">
        <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 leading-tight">
          {hook.name}
        </h2>
        <span
          className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-medium ${categoryColors[hook.category]}`}
        >
          {hook.category}
        </span>
      </div>
      <p className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed flex-1">
        {hook.description}
      </p>
      <a
        href={hook.repoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 dark:text-zinc-50 hover:underline"
      >
        View on GitHub
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          <polyline points="15 3 21 3 21 9" />
          <line x1="10" y1="14" x2="21" y2="3" />
        </svg>
      </a>
    </div>
  );
}
