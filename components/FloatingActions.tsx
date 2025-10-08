"use client";

import { Share2, Music, Music2, ArrowUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function FloatingActions({ musicSrc }: { musicSrc?: string }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current || !musicSrc) return;
    // Autoplay policies vary; user must interact to start. We'll keep it manual.
  }, [musicSrc]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (audioRef.current.paused) {
      audioRef.current.play();
      setPlaying(true);
    } else {
      audioRef.current.pause();
      setPlaying(false);
    }
  };

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: "우리 결혼합니다", text: "모바일 청첩장", url });
      } else {
        await navigator.clipboard.writeText(url);
        alert("링크가 복사되었습니다.");
      }
    } catch {}
  };

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <>
      {musicSrc && <audio ref={audioRef} src={musicSrc} loop />}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
        <button onClick={share} className="rounded-full p-3 shadow-md bg-white ring-1 ring-black/5 hover:bg-stone-50" aria-label="공유">
          <Share2 className="size-5" />
        </button>
        {musicSrc && (
          <button onClick={toggleMusic} className="rounded-full p-3 shadow-md bg-white ring-1 ring-black/5 hover:bg-stone-50" aria-label="음악">
            {playing ? <Music2 className="size-5" /> : <Music className="size-5" />}
          </button>
        )}
        <button onClick={toTop} className="rounded-full p-3 shadow-md bg-white ring-1 ring-black/5 hover:bg-stone-50" aria-label="맨 위로">
          <ArrowUp className="size-5" />
        </button>
      </div>
    </>
  );
}
