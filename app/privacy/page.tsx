import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Privacy notes — EvalForge", description: "Current data-flow notes for the EvalForge developer preview." };

export default function Page() {
  return <InfoPage eyebrow="Privacy notice draft · review with counsel" title="Know where evaluation content goes." intro="These notes describe the current developer preview and are not a complete legal privacy policy." sections={[{ title: "Before you run", body: "Text entered into the form stays in the page until you submit an evaluation." }, { title: "When you run", body: "The prompt, both responses, rubric, and task context are sent through OpenRouter to the configured model providers for processing." }, { title: "Saved history", body: "Saved evaluations are kept in local browser storage on this device. They are not synced to an EvalForge account." }, { title: "Sensitive information", body: "Do not submit confidential, personal, or restricted content unless you have permission to send it to the configured providers." }]} links={[{ href: "/docs", label: "Setup and data-use guide" }, { href: "/trust", label: "Trust and limitations" }]} notice="This preview has no user account or cloud history feature. Clearing browser site data removes locally saved evaluations." />;
}
