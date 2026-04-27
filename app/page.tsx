import { AboutSection } from "@/sections/about-section";
import { ContactSection } from "@/sections/contact-section";
import { HeroSection } from "@/sections/hero-section";
import { LatelySection } from "@/sections/lately-section";
import { ProjectsSection } from "@/sections/projects-section";
import { TimelineSection } from "@/sections/timeline-section";
import { TransitionSloganSection } from "@/sections/transition-slogan-section";
import { getHomepageData } from "@/lib/data";

export default async function Page() {
  const data = await getHomepageData();

  if (!data.profile) {
    return <main className="section-wrap py-20">Missing profile data. Run `npm run prisma:seed`.</main>;
  }

  return (
    <main>
      <header className="section-wrap sticky top-0 z-50 pt-4">
        <nav className="paper-block relative mx-auto max-w-2xl bg-[#fff9ef]/95 px-4 py-3 backdrop-blur">
          <div className="pointer-events-none absolute -left-2 -top-2 h-6 w-10 rotate-[-12deg] rounded-sm border-2 border-black bg-[#ffe27a]/90" />
          <div className="pointer-events-none absolute -right-2 top-2 h-6 w-12 rotate-[10deg] rounded-sm border-2 border-black bg-[#b8a7ff]/80" />
          <div className="mx-auto grid w-full grid-cols-3 items-center gap-1 text-center md:gap-2">
            <a
              href="#home"
              className="rounded-full border-2 border-transparent px-3 py-2 text-sm font-extrabold text-slate-800 transition hover:-translate-y-0.5 hover:border-black hover:bg-[#ffe27a]"
            >
              Home
            </a>
            <a
              href="#about"
              className="rounded-full border-2 border-transparent px-3 py-2 text-sm font-extrabold text-slate-800 transition hover:-translate-y-0.5 hover:border-black hover:bg-[#ffbfe0]"
            >
              About Me
            </a>
            <a
              href="#projects"
              className="rounded-full border-2 border-transparent px-3 py-2 text-sm font-extrabold text-slate-800 transition hover:-translate-y-0.5 hover:border-black hover:bg-[#bde6ff]"
            >
              My Work
            </a>
          </div>
        </nav>
      </header>
      <HeroSection intro={data.profile.shortIntro} slogan={data.profile.slogan} />
      <AboutSection who={data.profile.aboutWhoIAm} care={data.profile.aboutCare} building={data.profile.aboutBuilding} />
      <TransitionSloganSection />
      <LatelySection items={data.lately} />
      <TimelineSection items={data.timeline} />
      <ProjectsSection items={data.projects} />
      <ContactSection socials={data.socials} />
      <footer className="section-wrap pb-12 text-sm text-slate-700">Built with optimism, curiosity, and many cups of coffee.</footer>
    </main>
  );
}
