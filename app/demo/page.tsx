import Link from "next/link";

export const metadata = {
  title: "Sample review — EvalForge",
  description: "An illustrative, manually reviewed example of the EvalForge workflow.",
};

export default function Page() {
  const stages = ["Set the task and rubric", "Compare independent drafts", "Check disagreement and evidence", "Approve, edit, or reject"];
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 text-slate-200 sm:px-6 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">Illustrative example · no model was run</p>
      <h1 className="mt-3 text-4xl font-semibold text-white">A review is a sequence of checks, not a leaderboard.</h1>
      <p className="mt-5 max-w-3xl leading-7 text-slate-300">This sample shows the shape of a comparison. The short answers below are fictional placeholders; they are not benchmark results or claims about model quality.</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <article className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"><p className="text-xs uppercase tracking-widest text-cyan-300">Candidate A · sample</p><h2 className="mt-3 text-xl font-semibold text-white">Direct answer</h2><p className="mt-3 text-sm leading-6 text-slate-400">A concise response that follows the requested format but leaves one stated constraint unaddressed.</p></article>
        <article className="rounded-3xl border border-white/10 bg-white/[0.05] p-5"><p className="text-xs uppercase tracking-widest text-fuchsia-300">Candidate B · sample</p><h2 className="mt-3 text-xl font-semibold text-white">Complete answer</h2><p className="mt-3 text-sm leading-6 text-slate-400">A longer response that addresses the constraint and explains its assumptions, but includes one detail that still needs checking.</p></article>
      </div>
      <ol className="mt-8 grid gap-3 sm:grid-cols-4">{stages.map((stage, i) => <li key={stage} className="rounded-2xl border border-white/10 bg-slate-950/50 p-4"><span className="text-xs font-semibold text-cyan-300">0{i + 1}</span><p className="mt-2 text-sm text-white">{stage}</p></li>)}</ol>
      <p className="mt-6 text-sm leading-6 text-amber-100/80">EvalForge does not determine the truth of an answer. Verify important claims and follow the rules of the platform or task you are working on.</p>
      <Link href="/#console" className="mt-8 inline-flex min-h-11 items-center rounded-full bg-cyan-300 px-5 font-semibold text-slate-950">Open the review workspace</Link>
    </main>
  );
}
