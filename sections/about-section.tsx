import { Reveal } from "@/components/reveal";
import { KpopMembershipCard } from "@/components/kpop-membership-card";

export function AboutSection({ who, care, building }: { who: string; care: string; building: string }) {
  return (
    <section id="about" className="section-wrap py-16 md:py-24">
      <div className="mb-9">
        <h2 className="font-[var(--font-head)] text-4xl font-black leading-[0.95] tracking-[-0.02em] text-[#111] md:text-6xl">
          Welcome to
        </h2>
        <div className="mt-2 inline-block -rotate-[0.8deg] border-2 border-black bg-[#67b9ff] px-3 py-1.5 shadow-[0_4px_0_#141414] md:px-4 md:py-2">
          <p className="font-[var(--font-head)] text-3xl font-black leading-none tracking-[-0.015em] text-white md:text-5xl">
            Joy&apos;s World!
          </p>
        </div>
      </div>

      <div className="relative space-y-5">
        <span className="dog-sticker dog-float pointer-events-none absolute -right-1 top-22 z-10 hidden bg-[#fff4b8] md:inline-flex">
          ૮₍ᐢ• ﻌ •ᐢ₎ა
        </span>
        <span className="paw-drift pointer-events-none absolute right-[34%] top-[64%] hidden text-xs text-[#7e6bc9] md:block">🐾</span>
        <span className="paw-drift pointer-events-none absolute right-[32%] top-[69%] hidden text-[10px] text-[#7e6bc9] md:block">🐾</span>

        <div className="grid gap-4 lg:grid-cols-[1.18fr_0.82fr]">
          <Reveal>
            <article className="px-1 py-1 md:px-2">
              <div className="space-y-8">
                <div>
                  <h3 className="sticker sticker-lilac text-2xl md:text-3xl">origin story</h3>
                  <p className="mt-3 max-w-3xl text-[1.02rem] leading-8 text-slate-800">
                    I was born in April 2003 and grew up in a home full of freedom and love. My Asian parents have always
                    supported the things I genuinely enjoy, while giving me plenty of space to make my own choices. Maybe that is
                    why, in the middle of all that freedom, I ended up growing into someone made of many different and slightly
                    complicated little parts!
                  </p>
                </div>
                <div>
                  <h3 className="sticker sticker-butter text-2xl md:text-3xl">what moves me</h3>
                  <p className="mt-3 max-w-3xl text-[1.02rem] leading-8 text-slate-800">
                    I'm a high-energy doer with a head constantly full of wild ideas, and I've always loved turning those ideas
                    into something real. That's exactly why, during my second year at university, I made the bold decision to
                    switch from finance into computer science. I'm honestly so grateful to my 19-year-old self for making that
                    choice, because it gave me the ability I value most today: turning imagination into actual products.
                  </p>
                </div>
                <div>
                  <h3 className="sticker sticker-sky text-2xl md:text-3xl">current operating mode</h3>
                  <p className="mt-3 max-w-3xl text-[1.02rem] leading-8 text-slate-800">
                    Right now, I'm working as a product manager on my computer science capstone project. I'm also running a pet
                    clothing brand on the side (because I absolutely love cute animals). At this stage of my life, I'm
                    also hoping to find a full-time role in a company base in Sydney where I can create real value and keep growing
                    into the person I want to become. If anything about my world resonates with you, please let me know ;)
                  </p>
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.08}>
            <aside>
              <span className="dog-sticker dog-wiggle pointer-events-none absolute -bottom-2 right-8 z-10 hidden bg-[#ffe0f1] md:inline-flex">
                doggo approved
              </span>
              <KpopMembershipCard />
            </aside>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
