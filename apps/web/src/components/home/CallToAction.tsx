"use client";

import Link from "next/link";
import { m, useReducedMotion } from "motion/react";
import { Reveal } from "@/components/motion";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CallToAction() {
  const reduce = useReducedMotion();

  return (
    <section
      aria-labelledby="cta-heading"
      className="mx-auto max-w-6xl px-4 py-16"
    >
      <Reveal inView>
        <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-indigo-500/15 via-fuchsia-500/10 to-transparent p-8 text-center sm:p-12 md:p-14">
          <m.div
            aria-hidden
            className="absolute -right-16 -top-16 size-64 rounded-full bg-fuchsia-500/20 blur-3xl"
            animate={reduce ? undefined : { scale: [1, 1.25, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <h2
            id="cta-heading"
            className="relative text-2xl font-bold tracking-tight sm:text-3xl"
          >
            Try it on your own prompt
          </h2>
          <p className="relative mx-auto mt-2 max-w-md text-muted-foreground">
            It takes a few seconds, and you don&apos;t need an account.
          </p>
          <div className="relative mt-6 flex flex-wrap items-center justify-center gap-3">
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
