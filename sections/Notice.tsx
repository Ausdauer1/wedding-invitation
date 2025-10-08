import { Section } from "@/components/ui/Section";

type Reception = {
  title: string; datetime: string; place: string; address: string; tel?: string;
};

export function Notice({ receptions }: { receptions: readonly Reception[] }) {
  return (
    <Section id="notice" title="피로연 안내" subtitle="NOTICE">
      <div className="grid gap-4">
        {receptions.map((r, i) => (
          <div key={i} className="card p-5">
            <div className="text-sm text-stone-500">{r.title}</div>
            <div className="mt-1 font-medium">{r.datetime}</div>
            <div className="mt-1">{r.place}</div>
            <div className="text-stone-600">{r.address}</div>
            {r.tel && <div className="text-sm text-stone-500">Tel. {r.tel}</div>}
          </div>
        ))}
      </div>
    </Section>
  );
}
