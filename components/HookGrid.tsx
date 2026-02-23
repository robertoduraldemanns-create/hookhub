"use client";

import { useState } from "react";
import { hooks, HookCategory } from "@/data/hooks";
import CategoryFilter from "@/components/CategoryFilter";
import HookCard from "@/components/HookCard";

export default function HookGrid() {
  const [selected, setSelected] = useState<HookCategory | "All">("All");

  const filtered =
    selected === "All" ? hooks : hooks.filter((h) => h.category === selected);

  return (
    <div className="flex flex-col gap-6">
      <CategoryFilter selected={selected} onChange={setSelected} />
      {filtered.length === 0 ? (
        <p className="text-sm text-zinc-400">No hooks found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((hook) => (
            <HookCard key={hook.id} hook={hook} />
          ))}
        </div>
      )}
    </div>
  );
}
