"use client";

import { Section } from "@/components/ui/Section";
import { CopyField } from "@/components/ui/CopyField";

type Entry = { label: string; bank: string; number: string; holder: string };

export function Accounts({
  groomSide, brideSide
}: {
  groomSide: readonly Entry[]; brideSide: readonly Entry[];
}) {
  const render = (entries: readonly Entry[]) => (
    <div className="space-y-3">
      {entries.map((e, i) => (
        <div key={i} className="card p-4 space-y-1">
          <div className="text-sm text-stone-600">{e.label}</div>
          <CopyField value={`${e.bank} ${e.number}`} label={`${e.bank} / 예금주 ${e.holder}`} />
        </div>
      ))}
    </div>
  );

  return (
    <Section id="account" title="마음 전하실 곳" subtitle="ACCOUNT">
      <div className="grid gap-6">
        <div>
          <div className="mb-3 font-semibold">신랑측</div>
          {render(groomSide)}
        </div>
        <div>
          <div className="mt-2 mb-3 font-semibold">신부측</div>
          {render(brideSide)}
        </div>
      </div>
    </Section>
  );
}
