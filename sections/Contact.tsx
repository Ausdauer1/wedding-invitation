import { Section } from "@/components/ui/Section";

type Person = { role: string; name: string; phone: string };

function Column({ title, people }: { title: string; people: readonly Person[] }) {
  return (
    <div className="card p-5">
      <div className="text-sm text-stone-500">{title}</div>
      <div className="mt-2 space-y-2">
        {people.map((p, i) => (
          <a key={i} href={`tel:${p.phone}`} className="flex items-center justify-between rounded-xl border border-stone-200 p-3 hover:bg-stone-50">
            <div className="text-sm">
              <div className="font-medium">{p.role} {p.name}</div>
              <div className="text-stone-500">{p.phone}</div>
            </div>
            <span className="text-xs text-brand-700">전화하기</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Contact({
  groom, bride
}: {
  groom: readonly Person[]; bride: readonly Person[];
}) {
  return (
    <Section id="contact" title="CONTACT" subtitle="연락하기">
      <div className="grid sm:grid-cols-2 gap-4">
        <Column title="신랑측 GROOM" people={groom} />
        <Column title="신부측 BRIDE" people={bride} />
      </div>
    </Section>
  );
}
