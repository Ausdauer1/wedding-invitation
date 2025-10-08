"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const NAV = [
  { id: "invitation", label: "초대" },
  { id: "gallery", label: "갤러리" },
  { id: "schedule", label: "일정" },
  { id: "location", label: "오시는길" },
  { id: "transit", label: "교통" },
  { id: "account", label: "마음전하기" },
  { id: "notice", label: "피로연" },
  { id: "contact", label: "연락" },
];

export function HeaderNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    document.querySelector(`#${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={cn(
      "sticky top-0 z-40 border-b border-transparent",
      scrolled && "bg-white/70 blur-header border-stone-200"
    )}>
      <div className="container flex items-center gap-2 py-3">
        <div className="font-semibold">우리 결혼합니다</div>
        <nav className="ml-auto hidden sm:flex gap-2">
          {NAV.map((n) => (
            <button key={n.id} onClick={() => go(n.id)} className="px-3 py-1.5 text-sm rounded-lg hover:bg-stone-100">
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
