import type { Metadata, Viewport } from "next";

/**
 * The public address of the site, used for canonical links, the sitemap and
 * share previews. Set NEXT_PUBLIC_SITE_URL to override (for example a custom
 * domain). On Vercel the production address is picked up automatically.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/+$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "super-prompt",
  url: resolveSiteUrl(),
  title: "super-prompt: score and improve your AI prompts",
  description:
    "Paste a prompt and super-prompt scores it on clarity, context, constraints, format and examples, rewrites it, and shows the techniques behind every improvement. Free, no sign-up.",
} as const;

export const siteMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "prompt engineering",
    "prompt improver",
    "AI prompt coach",
    "ChatGPT prompts",
    "prompt scoring",
  ],
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export const siteViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1730" },
  ],
};

/** Pages worth indexing. Private pages (dashboard, history) are left out. */
export const publicPaths = ["/", "/analyze", "/about"] as const;
