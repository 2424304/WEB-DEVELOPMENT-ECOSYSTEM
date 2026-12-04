"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Escape HTML entities */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Lightweight, safe syntax highlighter producing token spans */
function highlight(code: string, language: string): string {
  let out = esc(code);
  const wrap = (cls: string) => `<span class="tok-${cls}">$1</span>`;

  if (language === "html" || language === "jsx") {
    out = out
      .replace(/(&lt;!--[\s\S]*?--&gt;)/g, wrap("com"))
      .replace(/(&lt;\/?)([a-zA-Z][\w-]*)/g, '$1<span class="tok-tag">$2</span>')
      .replace(/([a-zA-Z-]+)=(&quot;.*?&quot;|"[^"]*")/g, '<span class="tok-attr">$1</span>=<span class="tok-str">$2</span>');
  } else if (language === "css") {
    out = out
      .replace(/(\/\*[\s\S]*?\*\/)/g, wrap("com"))
      .replace(/([.#]?[a-zA-Z][\w-]*)(\s*\{)/g, '<span class="tok-tag">$1</span>$2')
      .replace(/([a-z-]+)(\s*:\s*)([^;{}]+)(;)/g, '<span class="tok-attr">$1</span>$2<span class="tok-str">$3</span>$4');
  } else if (language === "javascript" || language === "jsx") {
    out = out
      .replace(/(\/\/.*$)/gm, wrap("com"))
      .replace(/(&#39;[^&]*?&#39;|'[^']*'|`[^`]*`)/g, wrap("str"))
      .replace(/\b(const|let|var|function|return|if|else|for|of|in|while|try|catch|new|typeof|import|from|export|default|class|extends|null|undefined|true|false|=&gt;)\b/g, wrap("kw"))
      .replace(/\b(document|window|console|Math|JSON)\b/g, wrap("fn"));
  } else if (language === "bash") {
    out = out
      .replace(/(#.*$)/gm, wrap("com"))
      .replace(/(^|\s)(git|npm|node|cd|mkdir|npx|bun)\b/gm, '$1<span class="tok-kw">$2</span>')
      .replace(/(--[a-z-]+)/g, wrap("attr"));
  }
  return out;
}

export function CodeBlock({
  code,
  language = "html",
  caption,
}: {
  code: string;
  language?: string;
  caption?: string;
}) {
  const [copied, setCopied] = useState(false);
  const html = useMemo(() => highlight(code, language), [code, language]);
  const lines = code.split("\n").length;

  const copy = async () => {
    let ok = false;
    try {
      await navigator.clipboard.writeText(code);
      ok = true;
    } catch {
      // Clipboard API unavailable/denied — legacy fallback
      try {
        const ta = document.createElement("textarea");
        ta.value = code;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        document.body.removeChild(ta);
      } catch {
        ok = false;
      }
    }
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <figure className="my-5">
      <div className="overflow-hidden rounded-xl border border-navy-800/60 bg-navy-900 shadow-sm">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
          <div className="flex items-center gap-2">
            <span className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/80" />
            </span>
            <span className="ml-2 text-[11px] font-medium uppercase tracking-wider text-electric-300">
              {language} · {lines} lines
            </span>
          </div>
          <button
            onClick={copy}
            className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[11.5px] font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-electric-400"
            aria-label="Copy code to clipboard"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-green-400" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre className="wdle-code overflow-x-auto p-4 text-slate-100">
          <code dangerouslySetInnerHTML={{ __html: html }} />
        </pre>
      </div>
      {caption && (
        <figcaption className="mt-2 text-center text-xs text-slate-500">{caption}</figcaption>
      )}
    </figure>
  );
}
