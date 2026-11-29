import { InfoPage } from "@/components/InfoPage";

export const metadata = { title: "How EvalForge works", description: "The human-reviewed EvalForge model-comparison workflow." };

export default function Page() {
  return <InfoPage eyebrow="How it works" title="Four steps from task context to a human decision." intro="EvalForge turns a comparison into a reviewable process. Model output is supporting analysis; the reviewer owns the final choice." sections={[{ title: "1 · Define the task", body: "Select the category, paste the original prompt and two answers, then state the rubric and reference facts." }, { title: "2 · Check the policy", body: "Add platform rules and task instructions. Explicit no-AI or no-outside-tools policies stop the request before model calls." }, { title: "3 · Compare drafts", body: "If model access is configured and permitted, evaluator, skeptic, and judge passes draft scores and reasons." }, { title: "4 · Review and decide", body: "Check evidence and disagreements, edit the explanation, and choose what to do. EvalForge does not submit work elsewhere." }]} links={[{ href: "/#console", label: "Open the evaluation form" }, { href: "/demo", label: "See an illustrative sample" }]} />;
}
