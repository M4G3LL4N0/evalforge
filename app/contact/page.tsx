import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Contact EvalForge", description: "Contact the Noaerth team about EvalForge." };

export default function Page() {
  return <InfoPage eyebrow="Contact" title="Talk with the Noaerth team" intro="EvalForge is an early preview and does not yet have a dedicated support inbox. For company-level questions, use the Noaerth contact page." links={[{ href: "https://www.noaerth.com/contact", label: "Contact Noaerth" }, { href: "/", label: "Back to EvalForge" }]} notice="Please do not send prompts, candidate answers, API keys, or other sensitive material through a general inquiry." />;
}
