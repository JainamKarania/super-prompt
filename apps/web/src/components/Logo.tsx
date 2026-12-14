import Link from "next/link";
import { BrandMark } from "@/components/icons";
import { cn } from "@/lib/utils";

/**
 * The logo, as a link to the home page. There is no visible text, so the link
 * carries an aria-label that screen readers and search engines read.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      aria-label="super-prompt home"
      className={cn(
        "inline-flex items-center rounded-lg transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        className,
      )}
    >
      <BrandMark />
    </Link>
  );
}