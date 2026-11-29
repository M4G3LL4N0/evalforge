import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Preview terms — EvalForge", description: "Non-final usage notes for the EvalForge developer preview." };

export default function Page() {
  return <InfoPage eyebrow="Preview terms · draft for legal review" title="Use the preview with care." intro="EvalForge is an early developer preview. This page summarizes current product limits and is not a complete or counsel-reviewed agreement." sections={[{ title: "Human review required", body: "Scores and recommendations are drafts. You remain responsible for verifying outputs and making any decision." }, { title: "Follow task rules", body: "Do not use model assistance where the platform, employer, client, or task prohibits AI or outside tools. EvalForge blocks explicit prohibitions." }, { title: "No automatic submission", body: "EvalForge does not submit answers or take action on another platform for you." }, { title: "Provider processing", body: "Permitted evaluation inputs are sent through OpenRouter to configured model providers. Read the privacy notes before use." }]} links={[{ href: "/privacy", label: "Privacy and data flow" }, { href: "/docs", label: "Setup guide" }]} />;
}
