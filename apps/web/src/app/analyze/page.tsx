"use client";

import { useState } from "react";
import { Reveal } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScoreCard } from "@/components/ScoreCard";
import { RewriteView } from "@/components/RewriteView";
import { TechniquesUsed } from "@/components/TechniquesUsed";
import { analyzePrompt, errorMessage } from "@/lib/api";
import { TASK_TYPES, type Analysis, type TaskType } from "@/lib/schema";

const EXAMPLES: { label: string; task: TaskType; prompt: string }[] = [
  { label: "Blog post", task: "writing", prompt: "Write a blog post about coffee." },
  { label: "Code help", task: "code", prompt: "Fix my React code, it is not working." },
  { label: "Data analysis", task: "analysis", prompt: "Analyze my sales data and tell me what is going on." },
];

const TIPS = [
  "Say who the answer is for and why you need it.",
  "State limits: length, tone, scope.",
  "Describe the output format you want.",
];

export default function AnalyzePage() {
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [task, setTask] = useState<TaskType>("writing");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Analysis | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setResult(null);
    setLoading(true);
    try {
      setResult(await analyzePrompt({ prompt, task }));
    } catch (err) {
      setError(errorMessage(err));
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  function onPromptKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      if (!loading && prompt.trim() !== "") {
        e.currentTarget.form?.requestSubmit();
      }
    }
  }

  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
          Analyze a prompt
        </h1>
        <p className="text-muted-foreground">
          Paste a prompt to see how it scores and how it could be better.
        </p>
      </header>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-2xl border bg-card p-5 shadow-lg shadow-primary/5"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-muted-foreground">
            Try an example:
          </span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex.label}
              type="button"
              onClick={() => {
                setPrompt(ex.prompt);
                setTask(ex.task);
              }}
              className="rounded-full border px-3 py-1 text-xs font-medium transition-colors hover:border-primary/50 hover:bg-accent"
            >
              {ex.label}
            </button>
          ))}
        </div>

        <div className="space-y-1.5">
          <Textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={onPromptKeyDown}
            placeholder="Paste your prompt here..."
            rows={6}
            className="resize-y"
          />
          <p className="text-xs text-muted-foreground">
            {prompt.length} characters · Ctrl+Enter to submit
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <Select value={task} onValueChange={(v) => setTask(v as TaskType)}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TASK_TYPES.map((t) => (
                <SelectItem key={t} value={t} className="capitalize">
                  {t}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            type="submit"
            size="lg"
            disabled={loading || prompt.trim() === ""}
            className="shadow-lg shadow-primary/25"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </Button>
        </div>
      </form>

      {error ? (
        <p
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
        >
          {error}
        </p>
      ) : null}

      {loading && (
        <div role="status" className="space-y-3">
          <p className="text-sm text-muted-foreground">
            Scoring, finding techniques and rewriting. This usually takes a few
            seconds.
          </p>
          <Skeleton className="h-40 w-full rounded-2xl" />
          <Skeleton className="h-40 w-full rounded-2xl" />
        </div>
      )}

      {!loading && !result && !error && (
        <aside className="rounded-2xl border border-dashed p-5">
          <p className="mb-2 text-sm font-medium">What makes a good prompt</p>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {TIPS.map((tip) => (
              <li key={tip} className="flex gap-2">
                <span aria-hidden className="text-primary">
                  •
                </span>
                {tip}
              </li>
            ))}
          </ul>
        </aside>
      )}

      {!loading && result && (
        <div className="space-y-8">
          <Reveal>
            <ScoreCard analysis={result} />
          </Reveal>
          <Reveal delay={0.15}>
            <RewriteView analysis={result} />
          </Reveal>
          <Reveal delay={0.3}>
            <TechniquesUsed techniques={result.techniques} />
          </Reveal>
        </div>
      )}
    </main>
  );
}
