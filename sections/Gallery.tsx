"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { useState } from "react";

export function Gallery({ images }: { images: readonly string[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <Section id="gallery" title="웨딩 갤러리" subtitle="GALLERY">
      <div className="grid grid-cols-3 gap-2">
        {images.map((src, i) => (
          <button key={i} className="relative aspect-[3/4] overflow-hidden rounded-xl"
            onClick={() => setOpenIdx(i)}>
            <Image src={src} alt={`gallery-${i}`} fill className="object-cover" />
          </button>
        ))}
      </div>

      {/* lightbox */}
      {openIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={() => setOpenIdx(null)}>
          <div className="relative w-full max-w-screen-sm aspect-[3/4]">
            <Image src={images[openIdx]} alt="full" fill className="object-cover rounded-xl" />
          </div>
        </div>
      )}
    </Section>
  );
}
