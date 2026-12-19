"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { Check, Copy, Loader2, Phone, ShieldCheck, X } from "lucide-react";
import { useCopyToClipboard } from "@/hooks/v2/use-copy-to-clipboard";

type TurnstileWidgetId = string;
type TurnstileApi = {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      action: string;
      theme?: "light" | "dark" | "auto";
      size?: "normal" | "compact" | "flexible";
      callback: (token: string) => void;
      "error-callback"?: () => void;
      "expired-callback"?: () => void;
    }
  ) => TurnstileWidgetId;
  reset: (widgetId: TurnstileWidgetId) => void;
  remove: (widgetId: TurnstileWidgetId) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITEKEY ?? "";
const TURNSTILE_ACTION = "reveal-phone";

type ProtectedPhoneProps = {
  variant?: "sidebar" | "card";
};

export default function ProtectedPhone({ variant = "card" }: ProtectedPhoneProps) {
  const [expanded, setExpanded] = useState(false);
  const [scriptReady, setScriptReady] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [revealed, setRevealed] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<TurnstileWidgetId | null>(null);
  const { copied, copy } = useCopyToClipboard();

  const cleanupWidget = useCallback(() => {
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.remove(widgetIdRef.current);
      } catch {
        // Ignore teardown errors if DOM node already unmounted
      }
      widgetIdRef.current = null;
    }
  }, []);

  const resetWidget = useCallback(() => {
    if (widgetIdRef.current !== null && window.turnstile) {
      try {
        window.turnstile.reset(widgetIdRef.current);
      } catch {
        // Ignore reset failures during unmount
      }
    }
  }, []);

  const verifyToken = useCallback(
    async (token: string) => {
      setVerifying(true);
      setError(null);
      let succeeded = false;

      try {
        const res = await fetch("/api/reveal-phone", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        const data = (await res.json()) as {
          ok?: boolean;
          phone?: string;
          error?: string;
        };

        if (!res.ok || data.ok !== true || !data.phone) {
          throw new Error(data.error || "Verification failed. Please try again.");
        }

        succeeded = true;
        setRevealed(data.phone);
        setExpanded(false);
        cleanupWidget();
      } catch (err) {
        const msg =
          err instanceof Error
            ? err.message
            : "Verification failed. Please try again.";
        setError(msg);
      } finally {
        setVerifying(false);
        if (!succeeded) {
          resetWidget();
        }
      }
    },
    [cleanupWidget, resetWidget]
  );

  // Detect script already loaded across client-side navigations
  useEffect(() => {
    if (typeof window !== "undefined" && window.turnstile) {
      setScriptReady(true);
    }
    return () => {
      cleanupWidget();
    };
  }, [cleanupWidget]);

  // Explicitly render the Turnstile widget once expanded and ready
  useEffect(() => {
    if (!expanded || revealed || !scriptReady) return;
    if (!containerRef.current || widgetIdRef.current !== null) return;
    if (!window.turnstile) return;

    if (!SITE_KEY) {
      setError("Verification is currently unavailable. Please email instead.");
      return;
    }

    const isDark = document.documentElement.classList.contains("dark");

    widgetIdRef.current = window.turnstile.render(containerRef.current, {
      sitekey: SITE_KEY,
      action: TURNSTILE_ACTION,
      theme: isDark ? "dark" : "light",
      size: variant === "sidebar" ? "compact" : "normal",
      callback: (token: string) => {
        void verifyToken(token);
      },
      "expired-callback": () => {
        setError("Check expired. Please verify again.");
        resetWidget();
      },
      "error-callback": () => {
        setError("Verification check could not load. Please retry.");
      },
    });
  }, [expanded, revealed, scriptReady, variant, verifyToken, resetWidget]);

  const handleOpenCheck = () => {
    setError(null);
    setExpanded(true);
  };

  const handleClose = () => {
    cleanupWidget();
    setExpanded(false);
    setError(null);
  };

  const isSidebar = variant === "sidebar";
  const wrapperClass = isSidebar
    ? "w-full px-3 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/70 border border-black/[0.06] dark:border-white/[0.08]"
    : "w-full p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09]";

  if (revealed) {
    const telHref = `tel:${revealed.replace(/[^+\d]/g, "")}`;

    if (isSidebar) {
      return (
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/70 border border-indigo-500/40">
          <a
            href={telHref}
            className="flex items-center gap-2.5 min-w-0 text-zinc-900 dark:text-zinc-100 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
          >
            <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold">Call Now</div>
              <div className="text-xs font-mono tabular-nums truncate">
                {revealed}
              </div>
            </div>
          </a>
          <button
            type="button"
            aria-label="Copy phone number"
            onClick={() => copy(revealed)}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition shrink-0"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      );
    }

    return (
      <div className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-indigo-500/40">
        <a
          href={telHref}
          className="flex items-center gap-3 min-w-0 hover:text-indigo-600 dark:hover:text-indigo-400 transition"
        >
          <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
          <div className="min-w-0">
            <div className="text-[11px] font-mono text-zinc-500">Tap to call</div>
            <div className="text-sm font-mono font-medium tabular-nums text-zinc-950 dark:text-zinc-100 truncate">
              {revealed}
            </div>
          </div>
        </a>
        <button
          type="button"
          aria-label="Copy phone number"
          onClick={() => copy(revealed)}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-xs font-mono text-zinc-600 dark:text-zinc-300 hover:bg-indigo-50 dark:hover:bg-indigo-500/15 transition shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              Copied
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              Copy
            </>
          )}
        </button>
      </div>
    );
  }

  return (
    <>
      {expanded && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onReady={() => setScriptReady(true)}
        />
      )}

      {!expanded ? (
        isSidebar ? (
          <button
            type="button"
            onClick={handleOpenCheck}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl bg-[#FAFAFA] dark:bg-zinc-800/70 border border-black/[0.06] dark:border-white/[0.08] hover:border-indigo-500/50 transition text-left"
          >
            <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] font-semibold text-zinc-900 dark:text-zinc-100">
                Phone
              </div>
              <div className="text-xs text-zinc-500 dark:text-zinc-400">
                Click to reveal number
              </div>
            </div>
          </button>
        ) : (
          <button
            type="button"
            onClick={handleOpenCheck}
            className="w-full flex items-center gap-3 p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-black/[0.08] dark:border-white/[0.09] hover:border-indigo-500/50 transition text-left"
          >
            <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <div>
              <div className="text-[11px] font-mono text-zinc-500">Phone</div>
              <div className="text-sm font-medium text-zinc-950 dark:text-zinc-100">
                Click to reveal &amp; call
              </div>
            </div>
          </button>
        )
      ) : (
        <div className={wrapperClass}>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-zinc-800 dark:text-zinc-200">
              <ShieldCheck className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
              <span>Quick check to reveal phone</span>
            </div>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Cancel verification"
              className="w-6 h-6 rounded-md flex items-center justify-center text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className={isSidebar ? "overflow-x-auto flex justify-center" : "overflow-x-auto"}>
            <div ref={containerRef} className={isSidebar ? "min-h-[140px]" : "min-h-[65px]"} />
          </div>

          {verifying && (
            <div className="mt-2 flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-indigo-600 dark:text-indigo-400" />
              <span>Verifying with Cloudflare...</span>
            </div>
          )}

          {error && (
            <div className="mt-2 space-y-1.5">
              <p role="alert" className="text-xs text-red-600 dark:text-red-400">
                {error}
              </p>
              <button
                type="button"
                onClick={resetWidget}
                className="text-xs font-medium text-indigo-600 dark:text-indigo-400 underline underline-offset-2"
              >
                Retry check
              </button>
            </div>
          )}
        </div>
      )}
    </>
  );
}
