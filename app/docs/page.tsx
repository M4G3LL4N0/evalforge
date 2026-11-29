import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Setup and data use — EvalForge", description: "How to configure and use the EvalForge developer preview safely." };

export default function Page() {
  return <InfoPage eyebrow="Setup guide" title="Before you run an evaluation" intro="Check the task rules first. Do not submit a task when its policy forbids AI or outside tools; EvalForge blocks explicit prohibitions." sections={[{ title: "Data sent to providers", body: "When you run a permitted evaluation, the prompt, both responses, rubric, and task context are sent through OpenRouter to configured model providers." }, { title: "Keep secrets out of the browser", body: "An operator must configure OPENROUTER_API_KEY as a server-side deployment environment variable. Never paste it into the form." }, { title: "Review the draft", body: "Scores can be wrong. Check the reasoning and source evidence; EvalForge never submits a final answer for you." }, { title: "History location", body: "Saved evaluations stay in local browser storage on this device. Clearing site data removes them." }]} links={[{ href: "/product", label: "Product workflow" }, { href: "/trust", label: "Trust and limits" }]} notice="Do not submit sensitive, confidential, or restricted information unless you have permission to send it to the configured providers." />;
}
