"use client";
import React, { useMemo, useState } from "react";
import { Check, Plus, Search, X } from "lucide-react";
import { getSkillLabel, SKILL_CATEGORIES, SKILL_MAP } from "@/data/skill-map";

type TechStackSelectorProps = {
  value: string;
  onChange: (nextCsv: string) => void;
};

export default function TechStackSelector({ value, onChange }: TechStackSelectorProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [customTag, setCustomTag] = useState("");

  const selected = useMemo(
    () =>
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
    [value]
  );

  const selectedLower = useMemo(
    () => new Set(selected.map((s) => s.toLowerCase())),
    [selected]
  );

  const emit = (items: string[]) => onChange(items.join(", "));

  const toggleSkill = (key: string) => {
    if (selectedLower.has(key.toLowerCase())) {
      emit(selected.filter((item) => item.toLowerCase() !== key.toLowerCase()));
    } else {
      emit([...selected, key]);
    }
  };

  const removeSkill = (key: string) => {
    emit(selected.filter((item) => item !== key));
  };

  const addCustom = () => {
    const cleaned = customTag.trim().replace(/,+$/g, "");
    if (!cleaned) return;
    // Match an existing catalog key or label when possible
    const q = cleaned.toLowerCase();
    const matchedKey = Object.keys(SKILL_MAP).find(
      (k) => k.toLowerCase() === q || SKILL_MAP[k].title.toLowerCase() === q
    );
    const finalTag = matchedKey ?? cleaned;
    if (!selectedLower.has(finalTag.toLowerCase())) {
      emit([...selected, finalTag]);
    }
    setCustomTag("");
  };

  const query = search.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    return SKILL_CATEGORIES.filter(
      (cat) => activeCategory === "all" || cat.id === activeCategory
    )
      .map((cat) => {
        const skills = cat.skills.filter((key) => {
          if (!query) return true;
          const label = getSkillLabel(key).toLowerCase();
          return (
            key.toLowerCase().includes(query) ||
            label.includes(query) ||
            cat.label.toLowerCase().includes(query)
          );
        });
        return { ...cat, skills };
      })
      .filter((cat) => cat.skills.length > 0);
  }, [activeCategory, query]);

  return (
    <div className="space-y-3">
      {/* Selected Tags Bar */}
      <div className="bg-white border border-slate-300 rounded-xl p-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-semibold text-slate-600">
            Selected Technologies ({selected.length})
          </span>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => emit([])}
              className="text-[11px] font-medium text-red-600 hover:underline"
            >
              Clear all
            </button>
          )}
        </div>

        {selected.length === 0 ? (
          <p className="text-xs text-slate-400">
            No technologies selected yet. Search, click tags below, or add a custom technology.
          </p>
        ) : (
          <div className="flex flex-wrap gap-1.5">
            {selected.map((key) => (
              <span
                key={key}
                className="inline-flex items-center gap-1.5 bg-indigo-600 text-white text-[11px] font-medium px-2.5 py-1 rounded-lg shadow-xs"
                title={key}
              >
                <span>{getSkillLabel(key)}</span>
                <button
                  type="button"
                  onClick={() => removeSkill(key)}
                  aria-label={`Remove ${getSkillLabel(key)}`}
                  className="hover:bg-indigo-700 rounded p-0.5 transition"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Search + Add Custom */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search technology (e.g. TypeScript, MCP, Qdrant)..."
            className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl pl-9 pr-8 py-2 text-xs"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex gap-2">
          <input
            type="text"
            value={customTag}
            onChange={(e) => setCustomTag(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                addCustom();
              }
            }}
            placeholder="Add custom technology..."
            className="flex-1 bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs"
          />
          <button
            type="button"
            onClick={addCustom}
            className="inline-flex items-center gap-1 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-3 py-2 rounded-xl transition flex-shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-1.5">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border transition ${
            activeCategory === "all"
              ? "bg-slate-900 text-white border-slate-900"
              : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
          }`}
        >
          All Categories
        </button>
        {SKILL_CATEGORIES.map((cat) => {
          const activeCount = cat.skills.filter((s) =>
            selectedLower.has(s.toLowerCase())
          ).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full border transition ${
                activeCategory === cat.id
                  ? "bg-indigo-600 text-white border-indigo-600"
                  : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
              }`}
            >
              <span>{cat.label}</span>
              {activeCount > 0 && (
                <span
                  className={`text-[10px] px-1.5 rounded-full ${
                    activeCategory === cat.id
                      ? "bg-white/20 text-white"
                      : "bg-indigo-100 text-indigo-700"
                  }`}
                >
                  {activeCount}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Categorized Multi-Select Pool */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 max-h-80 overflow-y-auto space-y-4">
        {filteredCategories.length === 0 ? (
          <div className="text-center py-6">
            <p className="text-xs text-slate-500">
              No matching catalog tag for &ldquo;{search}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setCustomTag(search.trim());
                setSearch("");
              }}
              className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
            >
              <Plus className="w-3.5 h-3.5" />
              Use &ldquo;{search.trim()}&rdquo; as a custom technology
            </button>
          </div>
        ) : (
          filteredCategories.map((cat) => (
            <div key={cat.id}>
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  {cat.label}
                </h4>
                <span className="text-[10px] font-mono text-slate-400">
                  {cat.skills.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((key) => {
                  const isSelected = selectedLower.has(key.toLowerCase());
                  const label = getSkillLabel(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleSkill(key)}
                      title={`key: ${key}`}
                      className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-lg border transition ${
                        isSelected
                          ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                          : "bg-white text-slate-700 border-slate-200 hover:border-indigo-400 hover:text-indigo-700"
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3" />}
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
