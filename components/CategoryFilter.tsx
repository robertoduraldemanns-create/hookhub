"use client";

import { HookCategory, categories } from "@/data/hooks";

interface CategoryFilterProps {
  selected: HookCategory | "All";
  onChange: (category: HookCategory | "All") => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  const all: Array<HookCategory | "All"> = ["All", ...categories];

  return (
    <div className="flex flex-wrap gap-2">
      {all.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${
            selected === cat
              ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-900"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700"
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
