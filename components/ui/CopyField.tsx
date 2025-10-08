"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export function CopyField({
  value,
  label,
  className,
}: {
  value: string;
  label?: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <div className={cn("flex items-center gap-2 rounded-xl border border-stone-200 p-3 bg-white", className)}>
      <div className="flex-1 min-w-0">
        {label && <div className="text-xs text-stone-500">{label}</div>}
        <div className="truncate font-medium">{value}</div>
      </div>
      <button
        onClick={onCopy}
        className={cn(
          "inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs border",
          copied
            ? "bg-brand-50 text-brand-700 border-brand-200"
            : "bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100"
        )}
        aria-label="복사하기"
      >
        <Copy className="size-4" />
        {copied ? "복사됨" : "복사"}
      </button>
    </div>
  );
}
