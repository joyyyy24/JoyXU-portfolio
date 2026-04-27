export function SectionShell({ id, title, subtitle, children }: { id: string; title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="section-wrap py-16 md:py-24">
      <div className="mb-9">
        <div className="mb-3 flex items-center gap-3">
          <span className="sticker sticker-butter">Notebook Section</span>
          <span className="h-[2px] w-14 bg-black/40" />
        </div>
        <h2 className="section-title">
          <span className="section-title-highlight">{title}</span>
        </h2>
        {subtitle ? <p className="mt-3 max-w-2xl text-slate-700">{subtitle}</p> : null}
      </div>
      {children}
    </section>
  );
}
