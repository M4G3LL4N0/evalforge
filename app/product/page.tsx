import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Product workflow — EvalForge", description: "How EvalForge structures a human-reviewed comparison of AI answers." };

export default function Page() {
  return <InfoPage eyebrow="Product workflow" title="Compare answers with the decision trail in view." intro="EvalForge organizes a review. It does not certify answers or replace a human decision-maker." sections={[{ title: "01 · Context", body: "Choose a task category, add the original prompt, both candidate responses, and the rubric." }, { title: "02 · Policy", body: "Record platform and task rules first. Explicit prohibitions on AI or outside tools block the model workflow." }, { title: "03 · Analysis", body: "When a provider key is configured and use is allowed, independent model passes produce draft scores and reasons." }, { title: "04 · Human decision", body: "Review disagreements and evidence, edit the rationale, and decide what to do yourself. Nothing is submitted automatically." }]} links={[{ href: "/#console", label: "Open the evaluation form" }]} />;
}
