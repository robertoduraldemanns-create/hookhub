import Header from "@/components/Header";
import HookGrid from "@/components/HookGrid";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <Header />
      <main className="max-w-6xl mx-auto px-6 py-8">
        <HookGrid />
      </main>
    </div>
  );
}
