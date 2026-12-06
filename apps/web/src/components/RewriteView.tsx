"use client";

import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Analysis } from "@/lib/schema";

export function RewriteView({ analysis }: { analysis: Analysis }) {
  async function copy() {
    try {
      await navigator.clipboard.writeText(analysis.improved);
      toast.success("Improved prompt copied");
    } catch {
      toast.error("Could not copy. Select the text and copy it manually.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="rounded-2xl">
          <CardHeader>
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Original
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-sm">{analysis.original}</p>
          </CardContent>
        </Card>
        <Card className="rounded-2xl border-primary/40 bg-accent/40 shadow-lg shadow-primary/10">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold uppercase tracking-wider text-primary">
              Improved
            </CardTitle>
            <Button size="sm" variant="outline" onClick={copy}>
              Copy
            </Button>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap text-sm">{analysis.improved}</p>
          </CardContent>
        </Card>
      </div>

      {analysis.changes.length > 0 && (
        <section aria-labelledby="changes-heading" className="space-y-2">
          <h3 id="changes-heading" className="text-sm font-semibold">
            What changed
          </h3>
          <ul className="space-y-1.5">
            {analysis.changes.map((c) => (
              <li
                key={c}
                className="flex gap-2 text-sm text-muted-foreground"
              >
                <span aria-hidden className="text-primary">
                  ✓
                </span>
                {c}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
