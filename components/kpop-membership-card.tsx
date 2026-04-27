import Image from "next/image";

export function KpopMembershipCard() {
  const rows = [
    { label: "Name / 이름", value: "Joy XU" },
    { label: "Birthday / 생년월일", value: "April 15, 2003" },
    { label: "University / 학교", value: "UNSW" },
    { label: "Degree / 전공", value: "Computer Science" },
    { label: "Likes / 취향", value: "Kpop, Y2K Fashion, Cute animals" },
    { label: "Language / 언어", value: "English / Chinese / Japanese (anime-level)" },
  ];

  return (
    <article className="relative overflow-hidden rounded-[1.75rem] border-2 border-[#1e1e1e] bg-[#fffefa] p-4 shadow-[0_8px_0_#141414] md:p-5">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(103,185,255,0.08),transparent_34%),radial-gradient(circle_at_100%_100%,rgba(255,119,183,0.08),transparent_28%)]" />

      <div className="relative rounded-xl border border-[#2a2a2a] bg-white px-3 py-2">
        <div className="flex items-start justify-between gap-3">
          <div className="rounded-md border border-[#2a2a2a] bg-[#f0f6ff] px-2.5 py-1.5">
            <h3 className="font-[var(--font-head)] text-xl font-black leading-none tracking-[0.02em] text-[#141414] md:text-2xl">
              ID CARD
            </h3>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.11em] text-[#5f5f5f]">
              University of New South Wales
            </p>
          </div>
          <div className="rounded-md border border-[#2a2a2a] bg-[#f4f8ff] px-2 py-1 text-right">
            <p className="text-[9px] font-black uppercase tracking-[0.1em] text-[#667]">Serial No.</p>
            <p className="text-[10px] font-bold tracking-[0.08em] text-[#111]">JW-260401-AX7</p>
          </div>
        </div>
      </div>

      <div className="relative mt-3 grid gap-3 md:grid-cols-[0.72fr_1.28fr]">
        <div className="rounded-xl border border-[#2a2a2a] bg-white p-2">
          <div className="overflow-hidden rounded-lg border border-[#666] bg-[linear-gradient(180deg,#f9fbff_0%,#f5f7fb_100%)]">
            <div className="flex items-center justify-between border-b border-[#cfcfcf] px-2 py-1">
              <p className="text-[9px] font-black uppercase tracking-[0.1em] text-[#5f5f5f]">Portrait Photo</p>
              <span className="rounded-full border border-[#3a3a3a] px-1.5 py-0.5 text-[8px] font-black uppercase tracking-[0.08em] text-[#333]">
                Active
              </span>
            </div>
            <Image
              src="/profile/id-avatar-v2.svg"
              alt="Illustrated Joy XU portrait"
              width={991}
              height={1024}
              className="block h-auto w-full object-contain"
              sizes="200px"
            />
          </div>
        </div>

        <div className="rounded-xl border border-[#2a2a2a] bg-white px-3 py-2">
          <div className="space-y-1.5">
            {rows.map((row) => (
              <div key={row.label} className="border-b border-dashed border-[#c8c8c8] pb-1.5 last:border-b-0 last:pb-0">
                <p className="text-[9px] font-black uppercase tracking-[0.11em] text-[#6b6b6b]">{row.label}</p>
                <p className="mt-0.5 text-[12px] font-semibold leading-4 text-[#111]">{row.value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative mt-3 rounded-xl border border-[#2a2a2a] bg-white px-3 py-2.5">
        <p className="text-[10px] leading-4 text-[#4b4b4b]">
          Certified signature area - official member verified in Joy&apos;s little universe.
        </p>
        <div className="mt-2 flex items-end justify-between gap-3">
          <div className="flex-1 border-b border-dashed border-[#8c8c8c] pb-1">
            <p className="text-[9px] font-black uppercase tracking-[0.1em] text-[#6b6b6b]">Authorized Signature</p>
            <p className="mt-0.5 text-right -rotate-[2deg] font-['Brush_Script_MT','Snell_Roundhand','Lucida_Handwriting','Apple_Chancery',cursive] text-3xl leading-none text-black md:text-4xl">
              Joy Xu
            </p>
          </div>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#262626] bg-[#ffe47d] text-[8px] font-black uppercase tracking-[0.08em] text-[#222]">
            Signed
          </span>
        </div>
      </div>
    </article>
  );
}
