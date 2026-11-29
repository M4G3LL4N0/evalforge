import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "About EvalForge", description: "A human-reviewed workspace for comparing AI-generated evaluations." };

export default function Page() {
  return <InfoPage eyebrow="About EvalForge" title="Analysis is a draft. A person makes the call." intro="EvalForge is an early developer preview for comparing candidate answers with evaluator, skeptic, and judge passes. It keeps the rubric, compliance context, model outputs, and final human review in one inspectable workflow." sections={[{ title: "What it does", body: "Structures a comparison and surfaces draft scores, disagreements, and review checks." }, { title: "What it does not do", body: "It does not certify truth, replace a reviewer, or submit work to another platform." }]} links={[{ href: "/product", label: "See the workflow" }]} />;
}
