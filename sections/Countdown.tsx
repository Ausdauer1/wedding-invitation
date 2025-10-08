"use client";

import { Section } from "@/components/ui/Section";
import { useCountdown } from "@/components/hooks/useCountdown";

function Block({ label, value }: { label: string; value: number }) {
  const padded = value.toString().padStart(2, "0");
  return (
    <div className="text-center">
      <div className="card px-6 py-4 text-3xl font-semibold font-mono">{padded}</div>
      <div className="mt-2 text-xs text-stone-500">{label}</div>
    </div>
  );
}

export function Countdown({ iso, label }: { iso: string; label: string }) {
  const { days, hours, minutes, seconds } = useCountdown(iso);

  return (
    <Section id="schedule" title={label} subtitle="SCHEDULE">
      <div className="flex items-center justify-center gap-6 sm:gap-8">
        <Block label="Days" value={days} />
        <div className="text-2xl sm:text-3xl">:</div>
        <Block label="Hour" value={hours} />
        <div className="text-2xl sm:text-3xl">:</div>
        <Block label="Min" value={minutes} />
        <div className="text-2xl sm:text-3xl">:</div>
        <Block label="Sec" value={seconds} />
      </div>
    </Section>
  );
}
