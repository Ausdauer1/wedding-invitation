import { Section } from "@/components/ui/Section";

export function Transit({
  subway, bus, parking
}: {
  subway: readonly string[]; bus: readonly string[]; parking: readonly string[];
}) {
  return (
    <Section id="transit" title="교통 안내">
      <div className="space-y-6">
        <div className="card p-5">
          <div className="font-medium">지하철 이용 시</div>
          <ul className="mt-2 text-sm text-stone-700 list-disc pl-5 space-y-1">
            {subway.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
        <div className="card p-5">
          <div className="font-medium">버스 이용 시</div>
          <ul className="mt-2 text-sm text-stone-700 list-disc pl-5 space-y-1">
            {bus.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
        <div className="card p-5">
          <div className="font-medium">주차 안내</div>
          <ul className="mt-2 text-sm text-stone-700 list-disc pl-5 space-y-1">
            {parking.map((t, i) => <li key={i}>{t}</li>)}
          </ul>
        </div>
      </div>
    </Section>
  );
}
