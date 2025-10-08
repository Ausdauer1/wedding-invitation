"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";

export function Location({
  name, address, tel, naverMapUrl, kakaoNaviUrl, tmapUrl
}: {
  name: string; address: string; tel?: string;
  naverMapUrl?: string; kakaoNaviUrl?: string; tmapUrl?: string;
}) {
  return (
    <Section id="location" title="오시는 길" subtitle="LOCATION">
      <div className="card overflow-hidden">
        <div className="h-56 bg-gradient-to-br from-brand-100 to-brand-300 flex items-center justify-center">
          <div className="text-center">
            <div className="text-sm text-stone-700">지도 미리보기</div>
            <div className="text-xs text-stone-600 opacity-80">실제 길안내는 아래 앱에서 실행됩니다</div>
          </div>
        </div>
        <div className="p-6 space-y-3">
          <div className="text-lg font-semibold">{name}</div>
          <div className="text-stone-600">{address}</div>
          {tel && <div className="text-stone-500 text-sm">Tel. {tel}</div>}

          <div className="divider" />

          <div className="grid grid-cols-3 gap-2">
            <Button className="w-full" onClick={() => window.open(naverMapUrl, "_blank")}>네이버지도</Button>
            <Button className="w-full" onClick={() => window.open(tmapUrl, "_blank")}>티맵</Button>
            <Button className="w-full" onClick={() => window.open(kakaoNaviUrl, "_blank")}>카카오내비</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
