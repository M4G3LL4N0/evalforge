type InfoPageProps = {
  eyebrow: string;
  title: string;
  intro: string;
  sections?: Array<{ title: string; body: string }>;
  links?: Array<{ href: string; label: string }>;
  notice?: string;
};

export function InfoPage({ eyebrow, title, intro, sections = [], links = [], notice }: InfoPageProps) {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-200 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">{eyebrow}</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">{title}</h1>
      <p className="mt-5 leading-7 text-slate-300">{intro}</p>
      {sections.length ? <div className="mt-8 grid gap-4 sm:grid-cols-2">{sections.map((section) => <section key={section.title} className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"><h2 className="font-semibold text-white">{section.title}</h2><p className="mt-2 text-sm leading-6 text-slate-400">{section.body}</p></section>)}</div> : null}
      {notice ? <p className="mt-6 rounded-2xl border border-amber-200/15 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100">{notice}</p> : null}
      {links.length ? <div className="mt-8 flex flex-wrap gap-5 text-sm">{links.map((link) => <a key={link.href} href={link.href} className="text-cyan-300 hover:underline">{link.label}</a>)}</div> : null}
    </main>
  );
}
