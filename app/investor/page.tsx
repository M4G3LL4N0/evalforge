import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "Company information — EvalForge", description: "Current development and availability status for EvalForge." };

export default function Page() {
  return <InfoPage eyebrow="Company information" title="EvalForge is an early developer preview." intro="There is no public fundraising offer, investor deck, customer count, or financial projection on this page. The available evidence is the working evaluation interface and its source repository." links={[{ href: "/", label: "View the product" }]} />;
}
