"use client";

import { useEffect, useState } from "react";

const MAIN_LINE = "Turns out the side quests were the main quest";
const SUPPORT_LINE =
  "Here’s the timeline of how curiosity, chaos, and a few bold choices shaped my world...";

export function TransitionSloganSection() {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mainTyped, setMainTyped] = useState("");
  const [supportTyped, setSupportTyped] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      setMainTyped(MAIN_LINE);
      setSupportTyped(SUPPORT_LINE);
      setIsDone(true);
      return;
    }

    let mainIndex = 0;
    let supportIndex = 0;
    let mainTimer: ReturnType<typeof setInterval> | null = null;
    let supportTimer: ReturnType<typeof setInterval> | null = null;
    let pauseTimer: ReturnType<typeof setTimeout> | null = null;

    mainTimer = setInterval(() => {
      mainIndex += 1;
      setMainTyped(MAIN_LINE.slice(0, mainIndex));
      if (mainIndex >= MAIN_LINE.length) {
        if (mainTimer) clearInterval(mainTimer);
        pauseTimer = setTimeout(() => {
          supportTimer = setInterval(() => {
            supportIndex += 1;
            setSupportTyped(SUPPORT_LINE.slice(0, supportIndex));
            if (supportIndex >= SUPPORT_LINE.length) {
              if (supportTimer) clearInterval(supportTimer);
              setIsDone(true);
            }
          }, 22);
        }, 380);
      }
    }, 36);

    return () => {
      if (mainTimer) clearInterval(mainTimer);
      if (supportTimer) clearInterval(supportTimer);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [reducedMotion]);

  const showCursor = !isDone && !reducedMotion;

  return (
    <section className="section-wrap py-16 md:py-24" aria-label="Transition to timeline">
      <div className="relative px-1 py-3 text-center md:px-2 md:py-4">
        <span className="pointer-events-none absolute -left-2 top-1 hidden rotate-[-16deg] rounded-sm border-2 border-black bg-[#ffe27a] px-3 py-1 text-[10px] font-black uppercase tracking-[0.08em] text-black md:inline-flex">
          next chapter
        </span>
        <span className="pointer-events-none absolute -right-1 top-4 hidden text-lg text-[#ff77b7] md:block">✦</span>

        <div className="relative mx-auto inline-block max-w-full rotate-[-0.5deg] rounded-2xl border-2 border-black bg-[#fff3bb] px-4 py-3 shadow-[0_6px_0_#141414] md:px-6 md:py-4">
          <div className="pointer-events-none absolute -right-2 -top-2 h-5 w-9 rotate-[12deg] rounded-sm border-2 border-black bg-[#b8a7ff]/90" />
          <p className="text-center font-[var(--font-head)] text-[clamp(1.25rem,2.3vw,2.15rem)] leading-[1.08] font-black text-[#1e1e1e]">
            {mainTyped}
            {showCursor ? <span className="type-cursor ml-1 align-middle" /> : null}
          </p>
        </div>

        <p className="mx-auto mt-4 max-w-4xl min-h-[3.2rem] text-center text-sm leading-7 font-semibold text-slate-700 md:min-h-[2.6rem] md:text-lg md:leading-8">
          {supportTyped}
        </p>
      </div>
    </section>
  );
}
