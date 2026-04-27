import { Reveal } from "@/components/reveal";
import type { LifeUpdate } from "@prisma/client";

const updates = [
  { title: "Currently Building", content: "Social Media Platform for Education", tone: "bg-[#ffe9f4]" },
  { title: "Currently Watching", content: "XO Kitty", tone: "bg-[#edf5ff]" },
  { title: "Currently Learning", content: "Ice Skating", tone: "bg-[#fff5d6]" },
];

export function LatelySection({ items: _items }: { items: LifeUpdate[] }) {
  return (
    <section id="lately" className="section-wrap relative overflow-hidden py-24 md:py-32">
        <span className="pointer-events-none absolute left-1/2 top-0 h-5 w-14 -translate-x-1/2 rotate-[2deg] rounded-b-md border-x-2 border-b-2 border-black/60 bg-[#fff3b0]/80" />
        <span className="pointer-events-none absolute right-12 top-2 h-3 w-9 -rotate-[13deg] rounded-sm border border-black/50 bg-[#c8b5ff]/60" />
        <span className="pointer-events-none absolute left-4 top-4 text-xs text-[#ff77b7]">✦</span>
        <span className="pointer-events-none absolute left-10 top-9 text-[10px] text-[#7c6cff]">✶</span>
        <span className="pointer-events-none absolute right-8 top-6 text-sm text-[#ff77b7]">✦</span>
        <span className="pointer-events-none absolute right-4 top-12 text-[10px] text-[#7c6cff]">✶</span>
        <span className="pointer-events-none absolute bottom-5 left-5 text-[10px] text-[#7c6cff]">✦</span>
        <span className="pointer-events-none absolute bottom-4 right-6 text-xs text-[#ff77b7]">✶</span>

        <div className="mb-6 flex items-center gap-3">
          <span className="inline-flex -rotate-[1.8deg] rounded-lg border-2 border-black bg-[#ff77b7] px-4 py-1.5 text-lg font-black text-white shadow-[0_4px_0_#141414]">
            Recent Updates
          </span>
          <span className="text-[#ff77b7]">✦</span>
          <span className="text-[#7c6cff]">✶</span>
        </div>

        <div className="relative grid gap-3 md:grid-cols-3 md:gap-4">
          <div className="pointer-events-none absolute left-[18%] right-[18%] top-1/2 hidden border-t-2 border-dashed border-black/35 md:block" />
          <div className="pointer-events-none absolute left-1/2 top-[45%] hidden -translate-x-1/2 text-sm text-black/60 md:block">➜</div>
          <div className="pointer-events-none absolute left-[74%] top-[45%] hidden -translate-x-1/2 text-sm text-black/60 md:block">➜</div>

          {updates.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <article
                className={`relative rounded-2xl border-2 border-black p-4 shadow-[0_5px_0_#141414] ${
                  item.tone
                } ${i === 1 ? "md:-translate-y-1" : ""}`}
              >
                <span className="pointer-events-none absolute -right-1.5 -top-1.5 text-xs text-[#7c6cff]">✦</span>
                <span className="pointer-events-none absolute left-3 top-0 h-3 w-8 -translate-y-1/2 rotate-[-8deg] rounded-sm border border-black/50 bg-[#fff3b7]/80" />
                <span className="pointer-events-none absolute right-7 top-0 h-3 w-7 -translate-y-1/2 rotate-[9deg] rounded-sm border border-black/50 bg-[#c8b5ff]/70" />
                <span className="pointer-events-none absolute bottom-2 right-2 h-2.5 w-2.5 rounded-full border border-black/50 bg-[#ffe27a]" />
                <h3 className="mt-1 text-lg font-black">{item.title}</h3>
                <p className="mt-3 text-center text-xl font-extrabold leading-tight text-[#4336b5] underline decoration-2 underline-offset-4 md:text-2xl">
                  {item.content}
                </p>
                <p className="mt-3 inline-flex rounded-md border-2 border-black bg-white px-2 py-0.5 text-[10px] font-black uppercase tracking-[0.08em] text-[#4336b5]">
                  Mood:{" "}
                  {(_items[i]?.mood ?? "Playful").toUpperCase() === "GRATEFUL"
                    ? "EXCITED"
                    : (_items[i]?.mood ?? "Playful").toUpperCase()}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
    </section>
  );
}
