import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Pricing — EvalForge", description: "Availability and pricing status for EvalForge." };

export default function Page() {
  return <InfoPage eyebrow="Availability" title="No paid plan is being offered yet." intro="EvalForge is a developer preview. There is no published price, subscription, checkout, or service-level commitment." notice="When the hosted model workflow is enabled, provider requests require an operator-managed OpenRouter key and may incur provider charges." links={[{ href: "/docs", label: "Read setup and data-use notes" }]} />;
}
