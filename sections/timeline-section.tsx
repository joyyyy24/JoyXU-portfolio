import { Pill } from "@/components/pill";
import { Reveal } from "@/components/reveal";
import type { TimelineMilestone } from "@prisma/client";

export function TimelineSection({ items }: { items: TimelineMilestone[] }) {
  return (
    <section id="journey" className="section-wrap py-16 md:py-24">
      <div className="mb-10 text-center">
        <span className="sticker sticker-butter">timeline archive</span>
        <h2 className="section-title mt-3">
          <span className="section-title-highlight">Journey Timeline</span>
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-700">
          Main quests, side missions, and achievements unlocked.
        </p>
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="mb-8 hidden md:grid md:grid-cols-2 md:gap-12">
          <div className="flex justify-center">
            <span className="sticker sticker-butter px-6 py-2 text-2xl md:text-3xl">Main Quest</span>
          </div>
          <div className="flex justify-center">
            <span className="sticker sticker-sky px-6 py-2 text-2xl md:text-3xl">Side Quest</span>
          </div>
        </div>

        <div className="absolute bottom-0 left-1/2 top-0 hidden w-[3px] -translate-x-1/2 rounded-full border border-black bg-[#ffe27a] md:block" />
        <div className="space-y-5 md:space-y-7">
          {items.map((item, index) => {
            const isMainQuest = item.category.toLowerCase().includes("main");
            const isLeft = isMainQuest;
            const sideLabel = isMainQuest ? "Main Quest" : "Side Quest";

            return (
              <Reveal key={item.id} delay={index * 0.06}>
                <div className={`relative md:grid md:grid-cols-2 ${isLeft ? "" : "md:[&>*:first-child]:col-start-2"}`}>
                  <div
                    className={`relative rounded-2xl border-2 border-black p-4 shadow-[0_5px_0_#141414] md:w-[92%] ${
                      isLeft ? "bg-[#ffe9f4] md:mr-auto" : "bg-[#edf5ff] md:ml-auto"
                    }`}
                  >
                    <div className={`absolute top-7 hidden h-[2px] w-8 bg-black/45 md:block ${isLeft ? "-right-8" : "-left-8"}`} />
                    <div className="absolute top-5 hidden h-4 w-4 -translate-y-1/2 rounded-full border-2 border-black bg-white md:block md:left-1/2 md:-ml-2" />

                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs">
                      <Pill text={item.dateLabel} tone="purple" />
                      <Pill text={sideLabel} tone={isMainQuest ? "orange" : "teal"} />
                    </div>

                    <h3 className="text-lg font-black">
                      Lv.{item.level} {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-slate-800">{item.description}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
