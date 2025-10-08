import { wedding } from "@/wedding.config";
import { HeaderNav } from "@/components/HeaderNav";
import { FloatingActions } from "@/components/FloatingActions";
import { HeroCover } from "@/sections/HeroCover";
import { Invitation } from "@/sections/Invitation";
import { Gallery } from "@/sections/Gallery";
import { Countdown } from "@/sections/Countdown";
import { Location } from "@/sections/Location";
import { Transit } from "@/sections/Transit";
import { Accounts } from "@/sections/Accounts";
import { Notice } from "@/sections/Notice";
import { Contact } from "@/sections/Contact";

export default function Page() {
  const names = `${wedding.couple.groom} ♥ ${wedding.couple.bride}`;

  return (
    <main>
      <HeaderNav />
      <HeroCover names={names} dateLabel={wedding.dateTime.label} />
      <Invitation groom={wedding.contacts.groom} bride={wedding.contacts.bride} />
      <Gallery images={wedding.gallery} />
      <Countdown iso={wedding.dateTime.iso} label={new Date(wedding.dateTime.iso).toLocaleDateString("ko-KR")} />
      <Location
        name={wedding.venue.name}
        address={wedding.venue.address}
        tel={wedding.venue.tel}
        naverMapUrl={wedding.venue.naverMapUrl}
        kakaoNaviUrl={wedding.venue.kakaoNaviUrl}
        tmapUrl={wedding.venue.tmapUrl}
      />
      <Transit
        subway={wedding.transit.subway}
        bus={wedding.transit.bus}
        parking={wedding.transit.parking}
      />
      <Accounts groomSide={wedding.accounts.groomSide} brideSide={wedding.accounts.brideSide} />
      <Notice receptions={wedding.receptions} />
      <Contact groom={wedding.contacts.groom} bride={wedding.contacts.bride} />

      <div className="py-10 text-center text-xs text-stone-500">© 2025 청첩장 템플릿</div>

      <FloatingActions musicSrc={wedding.music.src} />
    </main>
  );
}
