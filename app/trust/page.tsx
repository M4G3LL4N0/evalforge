import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Trust and limitations — EvalForge", description: "Current safeguards and limits of the EvalForge preview." };

export default function Page() {
  return <InfoPage eyebrow="Trust and control" title="A review tool should show its limits." intro="EvalForge is designed to keep the human reviewer in charge. The current preview has no account system or shared cloud history." sections={[{ title: "Policy gate", body: "Explicit instructions that prohibit AI or outside tools return a block before any model provider request." }, { title: "Manual approval", body: "Model scores are drafts. There is no auto-submit to the platform being reviewed." }, { title: "Local history", body: "Saved evaluations are stored in local browser storage on this device." }, { title: "Provider data flow", body: "Running an allowed evaluation sends the prompt, responses, rubric, and task context through OpenRouter to configured model providers." }]} links={[{ href: "/privacy", label: "Privacy notes" }, { href: "/docs", label: "Setup and data use" }]} notice="This preview is not an accuracy guarantee, compliance certification, or professional advice." />;
}
