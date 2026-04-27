"use client";

import { motion } from "motion/react";
import Image from "next/image";

export function HeroSection({ intro, slogan }: { intro: string; slogan: string }) {
  return (
    <section id="home" className="section-wrap relative overflow-hidden pt-12 pb-20 md:pt-16 md:pb-24">
      <motion.div
        aria-hidden
        className="absolute -top-3 left-1 drop-shadow-[2px_2px_0_#141414]"
        animate={{ x: [0, 15, 0], y: [0, -12, 0] }}
        transition={{ repeat: Infinity, duration: 5 }}
      >
        <span className="heart-shape block" style={{ background: "#ffbfe0" }} />
      </motion.div>
      <motion.div
        aria-hidden
        className="absolute top-20 right-6 scale-75 drop-shadow-[2px_2px_0_#141414]"
        animate={{ x: [0, -16, 0], y: [0, 12, 0] }}
        transition={{ repeat: Infinity, duration: 6 }}
      >
        <span className="heart-shape block" style={{ background: "#bde6ff" }} />
      </motion.div>
      <motion.div
        className="absolute right-24 top-10 hidden rounded-full border-2 border-black bg-[#67b9ff] px-3 py-1 text-[10px] font-black uppercase tracking-[0.08em] md:block"
        animate={{ rotate: [0, -5, 3, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
      >
        online diary mode
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65 }}
        className="paper-block relative bg-[#fffdf8] p-5 md:p-8"
      >
        <div className="grid items-center gap-7 md:grid-cols-[1.1fr_0.9fr]">
          <div className="relative max-w-xl">
            <h1 className="font-black leading-[0.88] text-[#111]">
              <span className="block font-[var(--font-head)] text-[1.95rem] tracking-[-0.015em] md:text-[2.6rem]">I&apos;m</span>
              <span className="relative mt-1 block w-fit -rotate-[0.7deg] bg-[#ff6fb6] px-3 py-1.5 font-[var(--font-head)] text-[2.1rem] tracking-[-0.02em] text-black md:px-4 md:text-[3.35rem]">
                Joy XU,
                <span className="pointer-events-none absolute inset-0 border-2 border-black" />
              </span>
              <span className="mt-2 block font-[var(--font-head)] text-[1.9rem] tracking-[-0.02em] md:text-[3.2rem]">
                a Software Developer,
              </span>
              <span className="mt-2 block text-[1.18rem] leading-[1.05] tracking-[-0.01em] md:text-[1.8rem]">
                3 years deep in the{" "}
                <span className="relative inline-block -rotate-[0.5deg] bg-[#67b9ff] px-2 py-0.5 md:px-2.5">
                  coding side quest.
                  <span className="pointer-events-none absolute inset-0 border-2 border-black" />
                </span>
              </span>
            </h1>

            <div className="mt-6 space-y-1.5 text-sm leading-7 text-slate-700 md:text-[0.98rem]">
              <p className="font-semibold tracking-[0.01em] text-slate-800">
                Computer Science | AI Engineer | Snapshot Collector | kpop listener | Dog Lover ૮₍ ˶ᵔ ᵕ ᵔ˶ ₎ა
              </p>
              <p className="text-slate-700">debugger by trade, soft-life enjoyer by nature.</p>
              <p className="text-sm font-extrabold tracking-[0.02em] text-[#4336b5]">A HAPPY LITTLE NERD !!!!</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#journey" className="notebook-button button-primary !px-6 !py-3.5 !text-[13px] uppercase tracking-[0.05em]">
                View My Journey
              </a>
              <a href="#projects" className="notebook-button button-secondary !px-6 !py-3.5 !text-[13px] uppercase tracking-[0.05em]">
                Explore My Work
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm">
            <div className="absolute -left-4 -top-4 sticker sticker-butter rotate-[-8deg]">
              scrapbook portrait
            </div>
            <motion.div
              className="absolute left-0 top-18 z-20 inline-flex -translate-x-[72%] rotate-[4deg] items-center gap-1 rounded-full border-2 border-black bg-[#ffda57] px-3 py-1.5 text-[10px] font-black tracking-[0.03em] text-[#2f249f] shadow-[0_4px_0_#141414] md:top-20 md:text-xs"
              style={{ transformOrigin: "right center" }}
              animate={{ y: [0, -2, 0], rotate: [4, 5, 4] }}
              transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
            >
              <span aria-hidden>✦</span>
              <span>Currently @UNSW student</span>
              <span aria-hidden>★</span>
            </motion.div>
            <div className="absolute -bottom-3 -right-3 sticker sticker-pink rotate-[6deg]">dog lover energy</div>
            <div className="paper-block rotate-[1.2deg] overflow-hidden rounded-[2rem] bg-[#fff6ef] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.2rem] border-2 border-black bg-white">
                <Image
                  src="/profile/joy-photo-v2.jpg"
                  alt="Joy XU portrait"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 360px"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
