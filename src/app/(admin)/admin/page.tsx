"use client";
import React, { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  Clock,
  Database,
  Edit3,
  ExternalLink,
  FileCode,
  FolderKanban,
  Globe,
  Inbox,
  Layers,
  Lock,
  LogOut,
  Mail,
  Plus,
  PlusCircle,
  Save,
  ShieldAlert,
  Sparkles,
  Trash2,
  UploadCloud,
  User,
  X,
} from "lucide-react";
import { getSkillLabel } from "@/data/skill-map";
import TechStackSelector from "@/components/admin/tech-stack-selector";
import CaseStudyEditor, {
  type CaseStudyFields,
} from "@/components/admin/case-study-editor";
import type {
  ArchitectureLayer,
  ChallengeSolution,
  MetricResult,
  TechGroup,
} from "@/components/v2/types";

type Highlight = { heading: string; points: string[] };

type ProjectForm = {
  id: string;
  title: string;
  category: string;
  description: string;
  live: string;
  github: string;
  imageSrc: string;
  screenshots: string[];
  skills: string;
  highlights: Highlight[];
  order: number;
} & CaseStudyFields;

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY ?? "";
const ADMIN_TURNSTILE_ACTION = "admin-login";

const EMPTY_FORM: ProjectForm = {
  id: "",
  title: "",
  category: "AI & Agents",
  description: "",
  live: "",
  github: "",
  imageSrc: "",
  screenshots: [],
  skills: "",
  highlights: [{ heading: "Key Highlights", points: [""] }],
  order: 0,
  role: "",
  timeline: "",
  specs: [],
  problemStatement: "",
  architectureSummary: "",
  architectureLayers: [],
  techStackGroups: [],
  individualContribution: [],
  challengesAndSolutions: [],
  results: [],
  showSpectraMetricAudit: false,
  isPublicRepo: false,
};

export default function AdminPage() {
  const [mounted, setMounted] = useState(false);
  const [projects, setProjects] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [form, setForm] = useState<ProjectForm>(EMPTY_FORM);
  const [editing, setEditing] = useState<string | null>(null);
  const [status, setStatus] = useState<{ text: string; type: "success" | "error" | "" }>({
    text: "",
    type: "",
  });
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState<"list" | "form" | "messages">("list");
  const [formTab, setFormTab] = useState<"basic" | "copy" | "builders">("basic");
  const [uploadStatus, setUploadStatus] = useState<string>("");
  const [uploadPreview, setUploadPreview] = useState<string>("");
  const [screenshotStatus, setScreenshotStatus] = useState<string>("");

  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [turnstileReady, setTurnstileReady] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const cleanupTurnstile = useCallback(() => {
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.remove(widgetIdRef.current);
      } catch {
        // Ignore teardown errors if DOM unmounted
      }
      widgetIdRef.current = null;
    }
    setTurnstileToken("");
  }, []);

  const resetTurnstile = useCallback(() => {
    setTurnstileToken("");
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset failures
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined" && window.turnstile) {
      setTurnstileReady(true);
    }
    return () => {
      cleanupTurnstile();
    };
  }, [cleanupTurnstile]);

  useEffect(() => {
    if (!mounted || authed || !turnstileReady) return;
    if (!turnstileRef.current || widgetIdRef.current !== null) return;
    if (!window.turnstile || !TURNSTILE_SITE_KEY) return;

    widgetIdRef.current = window.turnstile.render(turnstileRef.current, {
      sitekey: TURNSTILE_SITE_KEY,
      action: ADMIN_TURNSTILE_ACTION,
      theme: "light",
      size: "flexible",
      callback: (token: string) => setTurnstileToken(token),
      "error-callback": () => setTurnstileToken(""),
      "expired-callback": () => setTurnstileToken(""),
    });
  }, [mounted, authed, turnstileReady]);

  useEffect(() => {
    setMounted(true);
    // Verify signed HttpOnly session cookie on load (zero raw password in sessionStorage)
    fetch("/api/admin/auth", { credentials: "include" })
      .then((res) => {
        if (res.ok) setAuthed(true);
      })
      .catch(() => {});
  }, []);

  const authFetch = (url: string, options: RequestInit = {}) =>
    fetch(url, {
      ...options,
      credentials: "include",
    });

  useEffect(() => {
    if (authed) {
      fetchProjects();
      fetchMessages();
    }
  }, [authed]);

  async function fetchProjects() {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (Array.isArray(data)) {
        setProjects(data);
      }
    } catch (e) {
      console.error("Failed to load projects", e);
    }
  }

  async function fetchMessages() {
    try {
      const res = await authFetch("/api/messages");
      const data = await res.json();
      if (Array.isArray(data)) {
        setMessages(data);
      }
    } catch (e) {
      console.error("Failed to load messages", e);
    }
  }

  async function deleteMessage(id: string) {
    if (!confirm("Delete this message?")) return;
    try {
      const res = await authFetch(`/api/messages?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showStatus("Message deleted.", "success");
        fetchMessages();
      } else {
        showStatus("Failed to delete message.", "error");
      }
    } catch {
      showStatus("Network error occurred.", "error");
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!form.id) {
      setUploadStatus("Enter Project ID first before uploading cover image");
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => setUploadPreview(ev.target?.result as string);
    reader.readAsDataURL(file);

    setUploadStatus("Uploading to Supabase Storage...");
    const fd = new FormData();
    fd.append("file", file);
    fd.append("projectId", form.id);

    try {
      const res = await authFetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (res.ok && data.success) {
        setForm((f) => ({ ...f, imageSrc: data.path }));
        setUploadPreview(data.path);
        setUploadStatus("Uploaded to Supabase CDN successfully");
      } else {
        setUploadStatus(`Error: ${data.error || "Upload failed"}`);
      }
    } catch {
      setUploadStatus("Error: Upload failed");
    }
  }

  async function handleScreenshotUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    if (!form.id) {
      setScreenshotStatus("Enter Project ID first before uploading screenshots");
      return;
    }

    setScreenshotStatus(`Uploading ${files.length} image(s) to Supabase Storage...`);
    const uploadedPaths: string[] = [];
    const errors: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const fd = new FormData();
      fd.append("file", file);
      fd.append("projectId", form.id);

      try {
        const res = await authFetch("/api/upload", { method: "POST", body: fd });
        const data = await res.json();
        if (res.ok && data.success) uploadedPaths.push(data.path);
        else errors.push(data.error || "Failed");
      } catch {
        errors.push(`Failed ${file.name}`);
      }
    }

    if (uploadedPaths.length > 0) {
      setForm((f) => ({
        ...f,
        screenshots: [...(f.screenshots || []), ...uploadedPaths],
      }));
    }

    setScreenshotStatus(
      errors.length > 0
        ? `Uploaded ${uploadedPaths.length} file(s); Errors: ${errors.join(", ")}`
        : `Uploaded ${uploadedPaths.length} screenshot(s) to Supabase CDN`
    );
  }

  async function saveProject() {
    if (!form.id.trim() || !form.title.trim()) {
      showStatus("Project Unique Slug and Display Title are required.", "error");
      return;
    }
    if (!form.live.trim()) {
      showStatus("Live / Demo URL is required (database constraint).", "error");
      return;
    }
    setLoading(true);
    const payload = {
      ...form,
      skills: form.skills
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    try {
      const res = await authFetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        showStatus("Project saved to Supabase successfully!", "success");
        setForm(EMPTY_FORM);
        setEditing(null);
        setTab("list");
        fetchProjects();
      } else {
        showStatus(data.error || "Failed to save project", "error");
      }
    } catch {
      showStatus("Network error occurred.", "error");
    } finally {
      setLoading(false);
    }
  }

  async function reorderProject(index: number, direction: -1 | 1) {
    const targetIdx = index + direction;
    if (targetIdx < 0 || targetIdx >= projects.length) return;
    const itemA = { ...projects[index] };
    const itemB = { ...projects[targetIdx] };
    const orderA = itemA.order ?? index;
    const orderB = itemB.order ?? targetIdx;
    const finalOrderA = orderB === orderA ? targetIdx + 1 : orderB;
    const finalOrderB = orderA === orderB ? index + 1 : orderA;

    try {
      const [resA, resB] = await Promise.all([
        authFetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...itemA, order: finalOrderA }),
        }),
        authFetch("/api/projects", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...itemB, order: finalOrderB }),
        }),
      ]);
      if (resA.ok && resB.ok) {
        showStatus("Display order updated cleanly.", "success");
        fetchProjects();
      } else {
        showStatus("Failed to update display order.", "error");
      }
    } catch {
      showStatus("Failed to reorder projects.", "error");
    }
  }

  async function deleteProject(id: string) {
    if (!confirm(`Delete project "${id}" permanently?`)) return;
    try {
      const res = await authFetch(`/api/projects?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showStatus(`Project "${id}" deleted.`, "success");
        fetchProjects();
      } else {
        showStatus("Failed to delete project.", "error");
      }
    } catch {
      showStatus("Network error occurred.", "error");
    }
  }

  function editProject(p: any) {
    setForm({
      ...EMPTY_FORM,
      ...p,
      skills: Array.isArray(p.skills) ? p.skills.join(", ") : p.skills || "",
      highlights: p.highlights?.length ? p.highlights : [{ heading: "", points: [""] }],
      screenshots: Array.isArray(p.screenshots) ? p.screenshots : [],
      order: p.order ?? 0,
      role: p.role || "",
      timeline: p.timeline || "",
      specs: Array.isArray(p.specs) ? p.specs : [],
      problemStatement: p.problemStatement || "",
      architectureSummary: p.architectureSummary || "",
      architectureLayers: Array.isArray(p.architectureLayers)
        ? (p.architectureLayers as ArchitectureLayer[])
        : [],
      techStackGroups: Array.isArray(p.techStackGroups)
        ? (p.techStackGroups as TechGroup[])
        : [],
      individualContribution: Array.isArray(p.individualContribution)
        ? (p.individualContribution as string[])
        : [],
      challengesAndSolutions: Array.isArray(p.challengesAndSolutions)
        ? (p.challengesAndSolutions as ChallengeSolution[])
        : [],
      results: Array.isArray(p.results) ? (p.results as MetricResult[]) : [],
      showSpectraMetricAudit: Boolean(p.showSpectraMetricAudit),
      isPublicRepo: Boolean(p.isPublicRepo),
    });
    setEditing(p.id);
    setUploadPreview(p.imageSrc || "");
    setUploadStatus("");
    setFormTab("basic");
    setTab("form");
  }

  function newProject() {
    setForm({ ...EMPTY_FORM, order: projects.length + 1 });
    setEditing(null);
    setUploadPreview("");
    setUploadStatus("");
    setFormTab("basic");
    setTab("form");
  }

  function showStatus(text: string, type: "success" | "error") {
    setStatus({ text, type });
    setTimeout(() => setStatus({ text: "", type: "" }), 5000);
  }

  function addHighlight() {
    setForm((f) => ({ ...f, highlights: [...f.highlights, { heading: "", points: [""] }] }));
  }
  function removeHighlight(i: number) {
    setForm((f) => ({ ...f, highlights: f.highlights.filter((_, idx) => idx !== i) }));
  }
  function updateHighlight(i: number, field: "heading", value: string) {
    setForm((f) => {
      const h = [...f.highlights];
      h[i] = { ...h[i], [field]: value };
      return { ...f, highlights: h };
    });
  }
  function addPoint(hi: number) {
    setForm((f) => {
      const h = [...f.highlights];
      h[hi] = { ...h[hi], points: [...h[hi].points, ""] };
      return { ...f, highlights: h };
    });
  }
  function updatePoint(hi: number, pi: number, value: string) {
    setForm((f) => {
      const h = [...f.highlights];
      const pts = [...h[hi].points];
      pts[pi] = value;
      h[hi] = { ...h[hi], points: pts };
      return { ...f, highlights: h };
    });
  }
  function removePoint(hi: number, pi: number) {
    setForm((f) => {
      const h = [...f.highlights];
      h[hi] = { ...h[hi], points: h[hi].points.filter((_, idx) => idx !== pi) };
      return { ...f, highlights: h };
    });
  }

  async function handleAuthSubmit() {
    if (!pw.trim()) {
      showStatus("Enter your workspace password.", "error");
      return;
    }
    if (!turnstileToken) {
      showStatus("Complete the security check before signing in.", "error");
      return;
    }

    setSigningIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password: pw, turnstileToken }),
      });
      const data = await res.json();
      if (res.ok && data.authenticated) {
        cleanupTurnstile();
        setAuthed(true);
        setPw("");
      } else {
        resetTurnstile();
        showStatus(data.error || "Incorrect Password Credentials", "error");
      }
    } catch {
      resetTurnstile();
      showStatus("Authentication request failed", "error");
    } finally {
      setSigningIn(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/admin/auth", { method: "DELETE", credentials: "include" }).catch(() => {});
    setAuthed(false);
  }

  const uniqueCategories = Array.from(new Set(projects.map((p) => p.category))).length;
  const previewSkills = form.skills
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 4);

  if (!mounted) {
    return <div className="min-h-screen bg-slate-50" />;
  }

  // ── LIGHT THEME LOGIN GATE ──────────────────────────────────
  if (!authed) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-8 w-full max-w-md shadow-xl shadow-slate-200/60">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center text-white shadow-md shadow-indigo-200 mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">
              VirajVerse Admin Studio
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              Sign in with workspace credentials to manage flagship projects
            </p>
          </div>

          <div className="space-y-4">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                onKeyDown={async (e) => {
                  if (e.key === "Enter") await handleAuthSubmit();
                }}
                placeholder="Enter workspace password..."
                className="w-full bg-white border border-slate-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 rounded-xl pl-10 pr-4 py-3 text-slate-900 text-sm focus:outline-none transition placeholder:text-slate-400"
              />
            </div>

            <div ref={turnstileRef} className="min-h-[65px] flex justify-center" />
            <Script
              src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
              strategy="afterInteractive"
              onLoad={() => setTurnstileReady(true)}
            />

            <button
              type="button"
              disabled={signingIn || !turnstileToken}
              onClick={handleAuthSubmit}
              className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 disabled:cursor-not-allowed text-white font-semibold py-3 rounded-xl shadow-sm transition text-sm"
            >
              {signingIn ? "Signing In..." : "Sign In to Studio"}
            </button>
          </div>

          {status.text && (
            <div className="mt-4 flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-700 text-xs font-medium">
              <ShieldAlert className="w-4 h-4 flex-shrink-0" />
              <span>{status.text}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── LIGHT THEME WORKSPACE ───────────────────────────────────
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 flex flex-col justify-between flex-shrink-0">
        <div className="p-6">
          <div className="flex items-center gap-3 pb-6 border-b border-slate-200 mb-6">
            <div className="relative w-10 h-10 rounded-full border border-slate-200 overflow-hidden flex-shrink-0 bg-slate-900">
              <img src="/assets/logo.png" alt="Virajverse Logo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-tight text-slate-900">VirajVerse Studio</h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span className="text-[11px] font-mono text-slate-500">HttpOnly Cookie Auth</span>
              </div>
            </div>
          </div>

          <nav className="space-y-1.5">
            <button
              onClick={() => setTab("list")}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                tab === "list"
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>Flagship Projects</span>
              <span className="ml-auto text-[11px] font-mono bg-white text-slate-600 rounded px-2 py-0.5 border border-slate-200">
                {projects.length}
              </span>
            </button>

            <button
              onClick={newProject}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                tab === "form" && !editing
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
              }`}
            >
              <PlusCircle className="w-4 h-4" />
              <span>Add Project</span>
            </button>

            <button
              onClick={() => {
                setTab("messages");
                fetchMessages();
              }}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition ${
                tab === "messages"
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-200"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
              }`}
            >
              <Mail className="w-4 h-4" />
              <span>Contact Inbox</span>
              {messages.length > 0 && (
                <span className="ml-auto text-[11px] font-mono bg-indigo-100 text-indigo-700 rounded px-2 py-0.5">
                  {messages.length}
                </span>
              )}
            </button>
          </nav>
        </div>

        <div className="p-6 border-t border-slate-200 bg-slate-50/70">
          <div className="space-y-2.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5" /> Storage
              </span>
              <span className="font-mono text-slate-700 bg-white border border-slate-200 px-2 py-0.5 rounded text-[11px]">
                Supabase CDN
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" /> Theme
              </span>
              <span className="font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded text-[11px]">
                Light Studio
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 mt-5 text-xs font-semibold text-slate-600 hover:text-red-600 bg-white border border-slate-200 hover:border-red-200 px-3 py-2.5 rounded-xl transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex flex-col">
        <header className="h-18 py-4 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              {tab === "list"
                ? "Flagship Projects Manager"
                : tab === "messages"
                ? "Contact Inbox"
                : editing
                ? `Edit Project: ${editing}`
                : "Create New Project"}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Supabase PostgreSQL & Storage Bucket Control Room
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 border border-slate-200 px-4 py-2 rounded-xl transition"
            >
              <span>View Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {status.text && (
          <div className="mx-8 mt-6">
            <div
              className={`flex items-center justify-between border rounded-xl px-4 py-3 ${
                status.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              <div className="flex items-center gap-2 text-sm font-medium">
                {status.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4" />
                ) : (
                  <ShieldAlert className="w-4 h-4" />
                )}
                <span>{status.text}</span>
              </div>
              <button onClick={() => setStatus({ text: "", type: "" })} className="opacity-60 hover:opacity-100">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        <div className="p-8 flex-1">
          {tab === "list" && (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-xs">
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                      Total Projects
                    </span>
                    <span className="text-3xl font-extrabold text-slate-900 mt-1 block">
                      {projects.length}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                    <FolderKanban className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-xs">
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                      Categories
                    </span>
                    <span className="text-3xl font-extrabold text-slate-900 mt-1 block">
                      {uniqueCategories}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center text-sky-600">
                    <Layers className="w-5 h-5" />
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-xs">
                  <div>
                    <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider">
                      Inbox Leads
                    </span>
                    <span className="text-3xl font-extrabold text-emerald-600 mt-1 block">
                      {messages.length}
                    </span>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center text-emerald-600">
                    <Inbox className="w-5 h-5" />
                  </div>
                </div>
              </div>

              {/* Project List */}
              <div className="space-y-3.5">
                {projects.length === 0 && (
                  <div className="bg-white border border-dashed border-slate-300 rounded-2xl py-20 text-center">
                    <FolderKanban className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                    <h3 className="font-bold text-slate-900 text-base">No projects in Supabase yet</h3>
                    <p className="text-slate-500 text-sm mt-1">
                      Click &quot;Sync 10 Flagship -&gt; DB&quot; in the sidebar to populate Supabase instantly.
                    </p>
                  </div>
                )}

                {projects.map((p, idx) => (
                  <div
                    key={p.id}
                    className="bg-white hover:border-indigo-300 border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row items-start md:items-center gap-5 transition shadow-xs"
                  >
                    <div className="w-28 h-20 bg-slate-100 border border-slate-200 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center">
                      {p.imageSrc ? (
                        <img
                          src={p.imageSrc}
                          alt={p.title}
                          className="w-full h-full object-cover"
                          onError={(e) => (e.currentTarget.style.display = "none")}
                        />
                      ) : (
                        <FileCode className="w-6 h-6 text-slate-400" />
                      )}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="text-[11px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                          {p.category}
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          #{p.order} · {p.id}
                        </span>
                      </div>
                      <h3 className="font-bold text-slate-900 text-base truncate">{p.title}</h3>
                      <p className="text-slate-600 text-xs mt-1 line-clamp-2">{p.description}</p>
                      {p.skills?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2.5">
                          {p.skills.map((s: string) => (
                            <span
                              key={s}
                              className="text-[10px] bg-slate-100 border border-slate-200 text-slate-700 px-2 py-0.5 rounded font-medium"
                            >
                              {getSkillLabel(s)}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => reorderProject(idx, -1)}
                        disabled={idx === 0}
                        title="Move Up"
                        className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-slate-600"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => reorderProject(idx, 1)}
                        disabled={idx === projects.length - 1}
                        title="Move Down"
                        className="p-2 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 text-slate-600"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => editProject(p)}
                        className="flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold px-3.5 py-2 rounded-xl border border-slate-200 transition"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => deleteProject(p.id)}
                        className="flex items-center gap-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold px-3.5 py-2 rounded-xl border border-red-200 transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === "messages" && (
            <div className="space-y-4">
              {messages.length === 0 && (
                <div className="bg-white border border-dashed border-slate-300 rounded-2xl py-20 text-center">
                  <Inbox className="w-8 h-8 text-slate-400 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-900">Inbox is empty</h3>
                </div>
              )}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col gap-3 shadow-xs"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 text-sm">{msg.full_name}</p>
                        <a href={`mailto:${msg.email}`} className="text-xs text-indigo-600 hover:underline">
                          {msg.email}
                        </a>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {msg.created_at && (
                        <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-1 rounded">
                          <Clock className="w-3 h-3 inline mr-1" />
                          {new Date(msg.created_at).toLocaleString("en-IN")}
                        </span>
                      )}
                      <button
                        onClick={() => deleteMessage(msg.id)}
                        className="p-2 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 border border-red-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm text-slate-700 whitespace-pre-wrap">
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "form" && (
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
              {/* Main Form */}
              <div className="xl:col-span-2 bg-white border border-slate-200 rounded-2xl p-8 shadow-xs">
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-200 mb-5">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => {
                        setTab("list");
                        setForm(EMPTY_FORM);
                        setEditing(null);
                      }}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 flex items-center justify-center text-slate-700"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div>
                      <h3 className="font-bold text-slate-900 text-base">
                        {editing ? `Edit Record: ${editing}` : "New Flagship Record"}
                      </h3>
                      <p className="text-xs text-slate-500">
                        Persisted directly to Supabase across Basic, Copy, and Case-Study Builders
                      </p>
                    </div>
                  </div>

                  {form.id.trim() && (
                    <a
                      href={`/projects/${encodeURIComponent(form.id.trim())}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 px-3.5 py-2 rounded-xl transition"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Preview Case Study
                    </a>
                  )}
                </div>

                {/* 3-Tab Switcher */}
                <div
                  role="tablist"
                  aria-label="Project editor tabs"
                  className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200 mb-6"
                >
                  {[
                    { id: "basic" as const, label: "1. Basic & Media" },
                    { id: "copy" as const, label: "2. Case Study Copy" },
                    { id: "builders" as const, label: "3. Structured Builders" },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={formTab === item.id}
                      onClick={() => setFormTab(item.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition ${
                        formTab === item.id
                          ? "bg-white text-indigo-700 shadow-sm border border-slate-200"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-5">
                  {formTab === "basic" && (
                    <>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Project Slug *
                      </label>
                      <input
                        value={form.id}
                        onChange={(e) =>
                          setForm({ ...form, id: e.target.value.toLowerCase().replace(/\s+/g, "-") })
                        }
                        placeholder="e.g. popwave-ai-article-writer"
                        disabled={!!editing}
                        className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm font-mono disabled:bg-slate-100"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Category *
                      </label>
                      <select
                        value={form.category}
                        onChange={(e) => setForm({ ...form, category: e.target.value })}
                        className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm"
                      >
                        <option value="AI & Agents">AI &amp; Agents</option>
                        <option value="Full-Stack SaaS">Full-Stack SaaS</option>
                        <option value="Cloud & Infra">Cloud &amp; Infra</option>
                        <option value="3D & Computer Vision">3D &amp; Computer Vision</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                    <div className="md:col-span-3">
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Project Title *
                      </label>
                      <input
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder="e.g. PopWave AI Newsroom & Engine"
                        className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Sort Order
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={form.order}
                        onChange={(e) => setForm({ ...form, order: parseInt(e.target.value, 10) || 0 })}
                        className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                      Description *
                    </label>
                    <textarea
                      value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })}
                      rows={3}
                      className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        Live / Demo URL * (Not Null)
                      </label>
                      <input
                        value={form.live}
                        onChange={(e) => setForm({ ...form, live: e.target.value })}
                        placeholder="https://..."
                        className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-1.5">
                        GitHub Repo URL
                      </label>
                      <input
                        value={form.github}
                        onChange={(e) => setForm({ ...form, github: e.target.value })}
                        placeholder="https://github.com/..."
                        className="w-full bg-white border border-slate-300 focus:border-indigo-500 rounded-xl px-3.5 py-2.5 text-sm font-mono"
                      />
                      <label className="mt-2.5 inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={form.isPublicRepo}
                          onChange={(e) =>
                            setForm({ ...form, isPublicRepo: e.target.checked })
                          }
                          className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="font-semibold">Public Repo</span>
                        <span className="text-slate-500">
                          ({form.isPublicRepo && form.github.trim() ? "Shown as Public" : "Shown as Private"})
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Supabase Storage Cover Image Upload */}
                  <div className="pt-4 border-t border-slate-200">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                      Cover Image (Supabase CDN Upload)
                    </label>
                    <input
                      value={form.imageSrc}
                      onChange={(e) => {
                        setForm({ ...form, imageSrc: e.target.value });
                        setUploadPreview(e.target.value);
                      }}
                      placeholder="/assets/projects-screenshots/flagship/..."
                      className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-sm font-mono mb-3"
                    />
                    <label
                      htmlFor="img-upload"
                      className="flex flex-col items-center justify-center w-full h-24 border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl cursor-pointer bg-slate-50 hover:bg-indigo-50/40 transition"
                    >
                      <UploadCloud className="w-5 h-5 text-slate-500 mb-1" />
                      <span className="text-xs font-semibold text-slate-700">
                        Upload Cover to Supabase Storage
                      </span>
                      <span className="text-[10px] text-slate-500">PNG, JPG, WEBP, GIF (max 10MB)</span>
                    </label>
                    <input id="img-upload" type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                    {uploadStatus && <p className="text-xs font-mono text-indigo-700 mt-2">{uploadStatus}</p>}
                  </div>

                  {/* Screenshots */}
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Gallery Screenshots
                      </label>
                      <span className="text-xs font-mono text-slate-500">
                        {(form.screenshots || []).length} attached
                      </span>
                    </div>
                    <label
                      htmlFor="screenshots-upload"
                      className="flex flex-col items-center justify-center w-full h-20 border-2 border-dashed border-slate-300 hover:border-indigo-400 rounded-xl cursor-pointer bg-slate-50"
                    >
                      <UploadCloud className="w-4 h-4 text-slate-500 mb-1" />
                      <span className="text-xs font-semibold text-slate-700">
                        Upload Multi-Screenshot Carousel
                      </span>
                    </label>
                    <input
                      id="screenshots-upload"
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={handleScreenshotUpload}
                    />
                    {screenshotStatus && (
                      <p className="text-xs font-mono text-indigo-700 mt-2">{screenshotStatus}</p>
                    )}
                    {form.screenshots?.length > 0 && (
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 mt-3">
                        {form.screenshots.map((scr, idx) => (
                          <div key={idx} className="relative rounded-xl overflow-hidden border border-slate-200 aspect-video group">
                            <img src={scr} alt={`Shot ${idx + 1}`} className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() =>
                                setForm((f) => ({
                                  ...f,
                                  screenshots: f.screenshots.filter((_, sIdx) => sIdx !== idx),
                                }))
                              }
                              className="absolute top-1.5 right-1.5 bg-red-600 text-white rounded-md px-1.5 py-0.5 text-[10px] opacity-0 group-hover:opacity-100 transition"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Categorized Searchable Tech Stack Selector */}
                  <div className="pt-4 border-t border-slate-200">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 mb-2">
                      Tech Stack Selector
                    </label>
                    <TechStackSelector
                      value={form.skills}
                      onChange={(nextCsv) => setForm({ ...form, skills: nextCsv })}
                    />
                  </div>

                  {/* Highlights */}
                  <div className="pt-4 border-t border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                        Case Study Highlights
                      </label>
                      <button
                        type="button"
                        onClick={addHighlight}
                        className="flex items-center gap-1 text-xs font-semibold bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Section
                      </button>
                    </div>
                    <div className="space-y-3">
                      {form.highlights.map((h, hi) => (
                        <div key={hi} className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                          <div className="flex gap-2 mb-3">
                            <input
                              value={h.heading}
                              onChange={(e) => updateHighlight(hi, "heading", e.target.value)}
                              placeholder="Section heading..."
                              className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-2 text-sm font-semibold"
                            />
                            <button
                              type="button"
                              onClick={() => removeHighlight(hi)}
                              className="px-2.5 rounded-lg bg-red-50 text-red-600 border border-red-200"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                          <div className="space-y-2">
                            {h.points.map((pt, pi) => (
                              <div key={pi} className="flex gap-2">
                                <input
                                  value={pt}
                                  onChange={(e) => updatePoint(hi, pi, e.target.value)}
                                  placeholder="Engineering point..."
                                  className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs"
                                />
                                <button
                                  type="button"
                                  onClick={() => removePoint(hi, pi)}
                                  className="text-slate-400 hover:text-red-600 px-2"
                                >
                                  ✕
                                </button>
                              </div>
                            ))}
                            <button
                              type="button"
                              onClick={() => addPoint(hi)}
                              className="text-xs font-semibold text-indigo-600 hover:underline"
                            >
                              + Add bullet
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                    </>
                  )}

                  {formTab === "copy" && (
                    <CaseStudyEditor
                      mode="copy"
                      value={form}
                      onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
                    />
                  )}

                  {formTab === "builders" && (
                    <CaseStudyEditor
                      mode="builders"
                      value={form}
                      onChange={(patch) => setForm((f) => ({ ...f, ...patch }))}
                    />
                  )}

                  <div className="flex gap-3 pt-4 border-t border-slate-200">
                    <button
                      onClick={saveProject}
                      disabled={loading}
                      className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white font-semibold px-6 py-2.5 rounded-xl text-sm transition shadow-sm"
                    >
                      <Save className="w-4 h-4" />
                      <span>{loading ? "Saving..." : editing ? "Update Project" : "Save Project"}</span>
                    </button>
                    <button
                      onClick={() => {
                        setTab("list");
                        setForm(EMPTY_FORM);
                        setEditing(null);
                      }}
                      className="bg-white hover:bg-slate-100 text-slate-700 font-semibold px-5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </div>

              {/* Live Portfolio Card Preview */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 sticky top-24 shadow-xs">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Live Card Preview
                  </span>
                  <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    Portfolio Grid
                  </span>
                </div>

                <div className="rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                  <div className="aspect-video bg-slate-900 relative overflow-hidden">
                    {uploadPreview || form.imageSrc ? (
                      <img
                        src={uploadPreview || form.imageSrc}
                        alt={form.title || "Preview"}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs">
                        Cover Preview
                      </div>
                    )}
                    <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase bg-black/75 text-white px-2.5 py-0.5 rounded-full">
                      {form.category || "Category"}
                    </span>
                    {form.highlights?.[0]?.heading && (
                      <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 text-[10px] font-mono bg-emerald-950/90 text-emerald-300 px-2 py-0.5 rounded">
                        <Sparkles className="w-2.5 h-2.5" />
                        {form.highlights[0].heading}
                      </span>
                    )}
                  </div>
                  <div className="p-4">
                    <h4 className="font-bold text-slate-900 text-base truncate">
                      {form.title || "Untitled Flagship Project"}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 line-clamp-2">
                      {form.description || "Short architectural summary will appear here."}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-3 pt-3 border-t border-slate-100">
                      {previewSkills.map((sk) => (
                        <span
                          key={sk}
                          className="text-[10px] font-medium bg-slate-100 text-slate-700 px-2 py-0.5 rounded"
                        >
                          {getSkillLabel(sk)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
