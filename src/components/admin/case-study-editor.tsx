"use client";

import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Layers,
  Plus,
  Sparkles,
  Trash2,
  Trophy,
  Wrench,
  X,
} from "lucide-react";
import type {
  ArchitectureLayer,
  ChallengeSolution,
  MetricResult,
  TechGroup,
} from "@/components/v2/types";

export type CaseStudyFields = {
  role: string;
  timeline: string;
  specs: string[];
  problemStatement: string;
  architectureSummary: string;
  architectureLayers: ArchitectureLayer[];
  techStackGroups: TechGroup[];
  individualContribution: string[];
  challengesAndSolutions: ChallengeSolution[];
  results: MetricResult[];
  showSpectraMetricAudit: boolean;
  isPublicRepo: boolean;
};

type CaseStudyEditorProps = {
  mode: "copy" | "builders";
  value: CaseStudyFields;
  onChange: (next: Partial<CaseStudyFields>) => void;
};

const ACCENT_OPTIONS: Array<{
  value: NonNullable<ArchitectureLayer["accent"]>;
  label: string;
  swatch: string;
}> = [
  { value: "indigo", label: "Indigo", swatch: "bg-indigo-500" },
  { value: "emerald", label: "Emerald", swatch: "bg-emerald-500" },
  { value: "amber", label: "Amber", swatch: "bg-amber-500" },
  { value: "zinc", label: "Neutral", swatch: "bg-slate-500" },
];

function moveItem<T>(arr: T[], index: number, direction: -1 | 1): T[] {
  const target = index + direction;
  if (target < 0 || target >= arr.length) return arr;
  const copy = [...arr];
  const [moved] = copy.splice(index, 1);
  copy.splice(target, 0, moved);
  return copy;
}

export default function CaseStudyEditor({
  mode,
  value,
  onChange,
}: CaseStudyEditorProps) {
  const [specDraft, setSpecDraft] = useState("");

  const addSpecChip = () => {
    const clean = specDraft.trim();
    if (!clean || value.specs.length >= 3) return;
    if (value.specs.includes(clean)) {
      setSpecDraft("");
      return;
    }
    onChange({ specs: [...value.specs, clean] });
    setSpecDraft("");
  };

  if (mode === "copy") {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Role (Sidebar)
            </label>
            <input
              value={value.role}
              onChange={(e) => onChange({ role: e.target.value })}
              placeholder="e.g. Full Stack Developer · Jupsoft Systems"
              className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
              Timeline Badge
            </label>
            <input
              value={value.timeline}
              onChange={(e) => onChange({ timeline: e.target.value })}
              placeholder="e.g. Sep 2026 - Present"
              className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm font-mono"
            />
          </div>
        </div>

        {/* Specs Lens Chips (up to 3) */}
        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              Specs Lens Chips (Max 3)
            </label>
            <span className="text-[11px] font-mono text-slate-500">
              {value.specs.length} / 3
            </span>
          </div>
          <p className="text-xs text-slate-500 mb-3">
            Short engineering highlights shown on the homepage &amp; projects card Specs toggle.
          </p>
          <div className="flex flex-wrap gap-2 mb-3">
            {value.specs.map((chip, idx) => (
              <span
                key={`${chip}-${idx}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium bg-indigo-50 text-indigo-700 border border-indigo-200 px-3 py-1.5 rounded-lg"
              >
                <span>{chip}</span>
                <button
                  type="button"
                  onClick={() =>
                    onChange({ specs: value.specs.filter((_, i) => i !== idx) })
                  }
                  aria-label={`Remove ${chip}`}
                  className="text-indigo-500 hover:text-red-600"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={specDraft}
              onChange={(e) => setSpecDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addSpecChip();
                }
              }}
              disabled={value.specs.length >= 3}
              placeholder={
                value.specs.length >= 3
                  ? "Maximum 3 chips added"
                  : "e.g. NestJS 11 + Prisma"
              }
              className="flex-1 bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2 text-sm disabled:bg-slate-100"
            />
            <button
              type="button"
              onClick={addSpecChip}
              disabled={value.specs.length >= 3 || !specDraft.trim()}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-50 border border-slate-200 text-xs font-semibold text-slate-800"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        </div>

        {/* 01 Problem Statement */}
        <div className="pt-4 border-t border-slate-200">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            01 · Problem Statement
          </label>
          <textarea
            value={value.problemStatement}
            onChange={(e) => onChange({ problemStatement: e.target.value })}
            rows={4}
            placeholder="Describe the core engineering or product problem solved..."
            className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm leading-relaxed"
          />
        </div>

        {/* 02 Architecture Summary */}
        <div className="pt-4 border-t border-slate-200">
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
            02 · Architecture Summary
          </label>
          <textarea
            value={value.architectureSummary}
            onChange={(e) => onChange({ architectureSummary: e.target.value })}
            rows={4}
            placeholder="Explain services, data flow, caching, auth boundaries, and integrations..."
            className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm leading-relaxed"
          />
        </div>

        {/* 04 Individual Contribution */}
        <div className="pt-4 border-t border-slate-200">
          <div className="flex items-center justify-between mb-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
              04 · Individual Contribution
            </label>
            <button
              type="button"
              onClick={() =>
                onChange({
                  individualContribution: [...value.individualContribution, ""],
                })
              }
              className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
            >
              <Plus className="w-3.5 h-3.5" /> Add Bullet
            </button>
          </div>
          {value.individualContribution.length === 0 ? (
            <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
              No contribution bullets added yet. Section stays hidden on the case study page while empty.
            </p>
          ) : (
            <div className="space-y-2.5">
              {value.individualContribution.map((pt, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <textarea
                    value={pt}
                    rows={2}
                    onChange={(e) => {
                      const next = [...value.individualContribution];
                      next[idx] = e.target.value;
                      onChange({ individualContribution: next });
                    }}
                    placeholder="Describe what you personally built or architected..."
                    className="flex-1 bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs leading-relaxed"
                  />
                  <div className="flex flex-col gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          individualContribution: moveItem(
                            value.individualContribution,
                            idx,
                            -1
                          ),
                        })
                      }
                      disabled={idx === 0}
                      title="Move up"
                      className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          individualContribution: moveItem(
                            value.individualContribution,
                            idx,
                            1
                          ),
                        })
                      }
                      disabled={idx === value.individualContribution.length - 1}
                      title="Move down"
                      className="p-1.5 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          individualContribution:
                            value.individualContribution.filter(
                              (_, i) => i !== idx
                            ),
                        })
                      }
                      title="Remove bullet"
                      className="p-1.5 rounded-lg border border-red-200 bg-red-50 hover:bg-red-100 text-red-600"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* SpectraBrowser 134 vs 46 Release Table Toggle */}
        <div className="pt-4 border-t border-slate-200">
          <label className="flex items-start gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer hover:border-indigo-300 transition">
            <input
              type="checkbox"
              checked={value.showSpectraMetricAudit}
              onChange={(e) =>
                onChange({ showSpectraMetricAudit: e.target.checked })
              }
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <div>
              <span className="block text-sm font-semibold text-slate-900">
                Show 134 vs 46 Release History Table
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Displays the SpectraBrowser + Infinity-Scraper MCP tool count progression table on this case study page.
              </span>
            </div>
          </label>
        </div>
      </div>
    );
  }

  // ── Mode: "builders" (Visual editors — zero raw JSON) ──────────
  return (
    <div className="space-y-8">
      {/* Architecture Diagram Layers */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-600" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Architecture Diagram Layers
            </h4>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                architectureLayers: [
                  ...value.architectureLayers,
                  { label: "", items: [""], accent: "indigo" },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
          >
            <Plus className="w-3.5 h-3.5" /> Add Layer
          </button>
        </div>
        {value.architectureLayers.length === 0 ? (
          <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
            No architecture diagram layers yet.
          </p>
        ) : (
          <div className="space-y-3">
            {value.architectureLayers.map((layer, li) => (
              <div
                key={li}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={layer.label}
                    onChange={(e) => {
                      const next = [...value.architectureLayers];
                      next[li] = { ...layer, label: e.target.value };
                      onChange({ architectureLayers: next });
                    }}
                    placeholder="Layer label (e.g. API & Auth)"
                    className="flex-1 min-w-[180px] bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold"
                  />
                  <select
                    value={layer.accent || "indigo"}
                    onChange={(e) => {
                      const next = [...value.architectureLayers];
                      next[li] = {
                        ...layer,
                        accent: e.target.value as ArchitectureLayer["accent"],
                      };
                      onChange({ architectureLayers: next });
                    }}
                    className="bg-white border border-slate-300 rounded-lg px-2.5 py-2 text-xs font-medium"
                  >
                    {ACCENT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        architectureLayers: moveItem(
                          value.architectureLayers,
                          li,
                          -1
                        ),
                      })
                    }
                    disabled={li === 0}
                    title="Move up"
                    className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        architectureLayers: moveItem(
                          value.architectureLayers,
                          li,
                          1
                        ),
                      })
                    }
                    disabled={li === value.architectureLayers.length - 1}
                    title="Move down"
                    className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        architectureLayers: value.architectureLayers.filter(
                          (_, i) => i !== li
                        ),
                      })
                    }
                    title="Remove layer"
                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-2 pl-1">
                  {layer.items.map((box, bi) => (
                    <div key={bi} className="flex gap-2">
                      <input
                        value={box}
                        onChange={(e) => {
                          const next = [...value.architectureLayers];
                          const items = [...layer.items];
                          items[bi] = e.target.value;
                          next[li] = { ...layer, items };
                          onChange({ architectureLayers: next });
                        }}
                        placeholder="Box label (e.g. NestJS 11 REST API)"
                        className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...value.architectureLayers];
                          next[li] = {
                            ...layer,
                            items: layer.items.filter((_, i) => i !== bi),
                          };
                          onChange({ architectureLayers: next });
                        }}
                        aria-label="Remove box"
                        className="text-slate-400 hover:text-red-600 px-2"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...value.architectureLayers];
                      next[li] = { ...layer, items: [...layer.items, ""] };
                      onChange({ architectureLayers: next });
                    }}
                    className="text-xs font-semibold text-indigo-600 hover:underline"
                  >
                    + Add box
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 03 · Tech Stack Groups */}
      <section className="pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              03 · Tech Stack Groups
            </h4>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                techStackGroups: [
                  ...value.techStackGroups,
                  { group: "", items: [""] },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
          >
            <Plus className="w-3.5 h-3.5" /> Add Group
          </button>
        </div>
        {value.techStackGroups.length === 0 ? (
          <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
            No grouped stack cards added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {value.techStackGroups.map((tg, gi) => (
              <div
                key={gi}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <input
                    value={tg.group}
                    onChange={(e) => {
                      const next = [...value.techStackGroups];
                      next[gi] = { ...tg, group: e.target.value };
                      onChange({ techStackGroups: next });
                    }}
                    placeholder="Group name (e.g. Backend & MCP)"
                    className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        techStackGroups: moveItem(value.techStackGroups, gi, -1),
                      })
                    }
                    disabled={gi === 0}
                    title="Move up"
                    className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        techStackGroups: moveItem(value.techStackGroups, gi, 1),
                      })
                    }
                    disabled={gi === value.techStackGroups.length - 1}
                    title="Move down"
                    className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        techStackGroups: value.techStackGroups.filter(
                          (_, i) => i !== gi
                        ),
                      })
                    }
                    title="Remove group"
                    className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2 pl-1">
                  {tg.items.map((item, ii) => (
                    <div key={ii} className="flex gap-2">
                      <input
                        value={item}
                        onChange={(e) => {
                          const next = [...value.techStackGroups];
                          const items = [...tg.items];
                          items[ii] = e.target.value;
                          next[gi] = { ...tg, items };
                          onChange({ techStackGroups: next });
                        }}
                        placeholder="Technology or framework..."
                        className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          const next = [...value.techStackGroups];
                          next[gi] = {
                            ...tg,
                            items: tg.items.filter((_, i) => i !== ii),
                          };
                          onChange({ techStackGroups: next });
                        }}
                        aria-label="Remove item"
                        className="text-slate-400 hover:text-red-600 px-2"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      const next = [...value.techStackGroups];
                      next[gi] = { ...tg, items: [...tg.items, ""] };
                      onChange({ techStackGroups: next });
                    }}
                    className="text-xs font-semibold text-indigo-600 hover:underline"
                  >
                    + Add item
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 05 · Challenges & Solutions */}
      <section className="pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-4 h-4 text-amber-600" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              05 · Challenges &amp; Solutions
            </h4>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                challengesAndSolutions: [
                  ...value.challengesAndSolutions,
                  { challenge: "", solution: "" },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
          >
            <Plus className="w-3.5 h-3.5" /> Add Pair
          </button>
        </div>
        {value.challengesAndSolutions.length === 0 ? (
          <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
            No challenge/solution cards added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {value.challengesAndSolutions.map((cs, ci) => (
              <div
                key={ci}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-semibold text-slate-500">
                    Card #{ci + 1}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          challengesAndSolutions: moveItem(
                            value.challengesAndSolutions,
                            ci,
                            -1
                          ),
                        })
                      }
                      disabled={ci === 0}
                      title="Move up"
                      className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                    >
                      <ArrowUp className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          challengesAndSolutions: moveItem(
                            value.challengesAndSolutions,
                            ci,
                            1
                          ),
                        })
                      }
                      disabled={ci === value.challengesAndSolutions.length - 1}
                      title="Move down"
                      className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                    >
                      <ArrowDown className="w-3 h-3" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onChange({
                          challengesAndSolutions:
                            value.challengesAndSolutions.filter(
                              (_, i) => i !== ci
                            ),
                        })
                      }
                      title="Remove card"
                      className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
                <textarea
                  value={cs.challenge}
                  rows={2}
                  onChange={(e) => {
                    const next = [...value.challengesAndSolutions];
                    next[ci] = { ...cs, challenge: e.target.value };
                    onChange({ challengesAndSolutions: next });
                  }}
                  placeholder="Challenge faced..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs leading-relaxed"
                />
                <textarea
                  value={cs.solution}
                  rows={2}
                  onChange={(e) => {
                    const next = [...value.challengesAndSolutions];
                    next[ci] = { ...cs, solution: e.target.value };
                    onChange({ challengesAndSolutions: next });
                  }}
                  placeholder="Engineering solution implemented..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs leading-relaxed"
                />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 06 · Results & Performance */}
      <section className="pt-6 border-t border-slate-200">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-emerald-600" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">
              06 · Results &amp; Performance Cards
            </h4>
          </div>
          <button
            type="button"
            onClick={() =>
              onChange({
                results: [
                  ...value.results,
                  { value: "", label: "", detail: "" },
                ],
              })
            }
            className="inline-flex items-center gap-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
          >
            <Plus className="w-3.5 h-3.5" /> Add Result
          </button>
        </div>
        {value.results.length === 0 ? (
          <p className="text-xs text-slate-500 bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4">
            No result metric cards added yet.
          </p>
        ) : (
          <div className="space-y-3">
            {value.results.map((r, ri) => (
              <div
                key={ri}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    value={r.value}
                    onChange={(e) => {
                      const next = [...value.results];
                      next[ri] = { ...r, value: e.target.value };
                      onChange({ results: next });
                    }}
                    placeholder="Metric (e.g. 52 Tools)"
                    className="w-36 bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-mono font-bold"
                  />
                  <input
                    value={r.label}
                    onChange={(e) => {
                      const next = [...value.results];
                      next[ri] = { ...r, label: e.target.value };
                      onChange({ results: next });
                    }}
                    placeholder="Label (e.g. FastMCP Admin Server)"
                    className="flex-1 min-w-[160px] bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onChange({ results: moveItem(value.results, ri, -1) })
                    }
                    disabled={ri === 0}
                    title="Move up"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                  >
                    <ArrowUp className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({ results: moveItem(value.results, ri, 1) })
                    }
                    disabled={ri === value.results.length - 1}
                    title="Move down"
                    className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-35 text-slate-600"
                  >
                    <ArrowDown className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        results: value.results.filter((_, i) => i !== ri),
                      })
                    }
                    title="Remove result"
                    className="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
                <textarea
                  value={r.detail}
                  rows={2}
                  onChange={(e) => {
                    const next = [...value.results];
                    next[ri] = { ...r, detail: e.target.value };
                    onChange({ results: next });
                  }}
                  placeholder="Short detail explaining the outcome..."
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-xs leading-relaxed"
                />
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
