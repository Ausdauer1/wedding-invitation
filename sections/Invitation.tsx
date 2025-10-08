import { Section } from "@/components/ui/Section";

type Person = { role: string; name: string; phone: string };

const findName = (people: readonly Person[], role: string) => people.find((p) => p.role === role)?.name;

export function Invitation({ groom, bride }: { groom: readonly Person[]; bride: readonly Person[] }) {
  const groomFather = findName(groom, "아버지");
  const groomMother = findName(groom, "어머니");
  const groomName = findName(groom, "신랑");

  const brideFather = findName(bride, "아버지");
  const brideMother = findName(bride, "어머니");
  const brideName = findName(bride, "신부");

  return (
    <Section id="invitation" title="소중한 분들을 초대합니다" subtitle="INVITATION">
      <div className="card p-8 leading-relaxed text-center text-base">
        <div className="flex items-center justify-center gap-8">
          <div className="flex-1 text-right">
            <span className="text-sm text-stone-600">
              {groomFather} · {groomMother}
            </span>
            <span className="text-xs text-stone-500"> 의 아들 </span>
            <span className="font-semibold">{groomName}</span>
          </div>
          <div className="w-px h-12 bg-stone-200" />
          <div className="flex-1 text-left">
            <span className="text-sm text-stone-600">
              {brideFather} · {brideMother}
            </span>
            <span className="text-xs text-stone-500"> 의 딸 </span>
            <span className="font-semibold">{brideName}</span>
          </div>
        </div>

        <p className="mt-8 text-pretty">
          함께 맞이하는 새로운 계절에 두 사람이 부부가 됩니다.
          <br />
          오늘의 떨림과 다짐을 잊지 않고 살아가겠습니다.
        </p>
      </div>
    </Section>
  );
}
