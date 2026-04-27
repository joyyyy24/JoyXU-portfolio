import { Reveal } from "@/components/reveal";
import { SectionShell } from "@/components/section-shell";
import type { Interest } from "@prisma/client";

export function InterestsSection({ items }: { items: Interest[] }) {
  return (
    <SectionShell id="interests" title="Interests" subtitle="Small things that keep me curious and energized.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.05}>
            <article className="paper-block h-full bg-[#fffdf8] p-5 transition hover:-translate-y-1.5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-2xl">{item.emoji}</p>
                <span className="sticker sticker-butter">collectible</span>
              </div>
              <h3 className="mt-2 text-lg font-black">{item.name}</h3>
              <p className="mt-2 text-sm text-slate-800">{item.description}</p>
              <p className="mt-4 inline-flex rounded-md border-2 border-black bg-[#bde6ff] px-2 py-1 text-xs font-extrabold text-black">
                #{item.vibeTag}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </SectionShell>
  );
}
