import { Globe, Link, Mail, Sparkles } from "lucide-react";
import type { SocialLink } from "@prisma/client";
import { SectionShell } from "@/components/section-shell";

const iconMap = {
  github: Link,
  linkedin: Globe,
  mail: Mail,
  sparkles: Sparkles,
};

export function ContactSection({ socials }: { socials: SocialLink[] }) {
  return (
    <SectionShell id="contact" title="Contact & Socials" subtitle="Always happy to connect, collaborate, or chat about ideas.">
      <div className="paper-block flex flex-wrap items-center gap-3 bg-[#fffdf8] p-6">
        {socials.map((link) => {
          const Icon = iconMap[link.icon as keyof typeof iconMap] ?? Sparkles;
          return (
            <a
              key={link.id}
              href={link.url}
              className="inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-extrabold text-slate-800 transition hover:-translate-y-0.5 hover:bg-[#fff0f8]"
            >
              <Icon className="h-4 w-4" /> {link.label}
            </a>
          );
        })}
      </div>
    </SectionShell>
  );
}
