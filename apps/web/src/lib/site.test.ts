import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

async function loadSite() {
  vi.resetModules();
  return import("./site");
}

describe("siteConfig.url", () => {
  it("uses NEXT_PUBLIC_SITE_URL and drops a trailing slash", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com/");
    const { siteConfig } = await loadSite();
    expect(siteConfig.url).toBe("https://example.com");
  });

  it("falls back to the Vercel production address", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "super-prompt.vercel.app");
    const { siteConfig } = await loadSite();
    expect(siteConfig.url).toBe("https://super-prompt.vercel.app");
  });

  it("falls back to localhost when nothing is set", async () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");
    vi.stubEnv("VERCEL_PROJECT_PRODUCTION_URL", "");
    const { siteConfig } = await loadSite();
    expect(siteConfig.url).toBe("http://localhost:3000");
  });
});

describe("metadata", () => {
  it("has a title template and a description", async () => {
    const { siteMetadata } = await loadSite();
    expect(siteMetadata.description).toMatch(/prompt/i);
    expect(siteMetadata.title).toMatchObject({ template: "%s | super-prompt" });
  });
});
