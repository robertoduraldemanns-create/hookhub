export default function Header() {
  return (
    <header className="border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 py-5">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">
          HookHub
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Discover open-source Claude Code hooks
        </p>
      </div>
    </header>
  );
}
