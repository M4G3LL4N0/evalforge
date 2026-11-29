import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Help — EvalForge", description: "Setup and troubleshooting notes for the EvalForge developer preview." };

export default function Page() {
  return <InfoPage eyebrow="Help" title="Setup and troubleshooting" intro="The hosted model workflow requires an operator-configured OPENROUTER_API_KEY in the deployment environment. The browser never needs this key." sections={[{ title: "History is empty on another browser", body: "Saved evaluations are stored in this browser only. They are not an account or cloud backup." }, { title: "A result disagrees with your judgment", body: "Treat scores as drafts. Verify important claims against primary evidence and make the final decision yourself." }]} links={[{ href: "/docs", label: "Setup and data use" }, { href: "/contact", label: "Contact" }]} />;
}
