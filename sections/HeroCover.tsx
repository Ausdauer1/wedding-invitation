import Image from "next/image";

export function HeroCover({ names, dateLabel }: { names: string; dateLabel: string }) {
  return (
    <section className="relative">
      <div className="relative h-[66vh] sm:h-[75vh]">
        <Image
          src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1600&auto=format&fit=crop"
          alt="cover"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
          <div className="text-sm tracking-widest opacity-90">INVITATION</div>
          <h1 className="mt-3 text-4xl sm:text-5xl font-semibold font-display">{names}</h1>
          <p className="mt-3 text-base opacity-95">{dateLabel}</p>
        </div>
      </div>
    </section>
  );
}
