import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

const areas = [
  { name: "Clarity", question: "Is the goal specific and unambiguous?" },
  { name: "Context", question: "Does it give background, audience and purpose?" },
  { name: "Constraints", question: "Does it set limits on length, tone or scope?" },
  { name: "Format", question: "Does it say what the output should look like?" },
  { name: "Examples", question: "Does it show what a good answer looks like?" },
];

const steps = [
  "The AI coach scores your prompt from 0 to 10 on each of the five areas, with feedback.",
  "The app looks up the three most relevant prompting techniques from a small library of notes.",
  "The coach rewrites your prompt to fix the weakest areas, using those techniques where they fit.",
  "The rewrite is scored again. If it did not improve, the coach tries once more and keeps the better version.",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-10 p-6">
      <header className="space-y-3">
        <h1 className="text-3xl font-bold">About super-prompt</h1>
        <p className="text-muted-foreground">
          super-prompt helps you write better prompts for AI tools. Paste a
          prompt, and it scores it, rewrites it and shows you which techniques
          made the difference, so you learn the pattern for next time.
        </p>
      </header>

      <section aria-labelledby="scoring" className="space-y-4">
        <h2 id="scoring" className="text-2xl font-semibold">
          How scoring works
        </h2>
        <p className="text-sm text-muted-foreground">
          Every prompt is scored on the same five areas. Scores are strict, so
          a vague one-line prompt should score low.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {areas.map((area) => (
            <li key={area.name} className="rounded-lg border p-4">
              <p className="font-medium">{area.name}</p>
              <p className="text-sm text-muted-foreground">{area.question}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="rewrite" className="space-y-4">
        <h2 id="rewrite" className="text-2xl font-semibold">
          How the rewrite is made
        </h2>
        <ol className="list-decimal space-y-2 pl-5 text-sm">
          {steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="text-sm text-muted-foreground">
          The techniques come from a library of short notes based on public
          prompt-engineering guidance. Each result links to its source.
          Scores and rewrites come from an AI model, so treat them as coaching,
          not as a grade.
        </p>
      </section>

      <section aria-labelledby="privacy" className="space-y-4">
        <h2 id="privacy" className="text-2xl font-semibold">
          Privacy
        </h2>
        <ul className="list-disc space-y-2 pl-5 text-sm">
          <li>
            There are no accounts. Your analyses are saved so you can see them
            in History and the Dashboard, and they are tied to a random ID kept
            in this browser, not to your name or email. If you clear your
            browser data, you lose access to them.
          </li>
          <li>
            Your prompt is sent to an AI provider to be scored and rewritten.
          </li>
          <li>
            A trace of each run, including the prompt text, is kept in a
            monitoring tool for debugging, and results may be cached for up to
            24 hours so that repeated prompts are fast.
          </li>
          <li>
            You can delete any analysis from History. That removes it from the
            database, but not from debugging traces or the short-lived cache.
          </li>
          <li>
            Please do not paste passwords, keys or personal data into a prompt.
          </li>
        </ul>
      </section>

      <Link href="/analyze" className={buttonVariants({ size: "lg" })}>
        Analyze a prompt
      </Link>
    </main>
  );
}
