import Link from "next/link";
import { Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CallToAction() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <Reveal inView>
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/10 to-transparent p-10 text-center md:p-14">
          <h2 className="text-3xl font-bold tracking-tight">
            Try it on your own prompt
          </h2>
          <p className="mx-auto mt-2 max-w-md text-muted-foreground">
            It takes a few seconds, and you don&apos;t need an account.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/analyze"
              className={cn(
                buttonVariants({ size: "lg" }),
                "shadow-lg shadow-primary/25",
              )}
            >
              Analyze a prompt
            </Link>
            <Link
              href="/about"
              className={buttonVariants({ size: "lg", variant: "outline" })}
            >
              Read about privacy
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
