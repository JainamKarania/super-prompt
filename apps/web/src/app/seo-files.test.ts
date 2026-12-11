import { describe, expect, it, vi } from "vitest";

vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://example.com");

describe("sitemap and robots", () => {
  it("lists only the public pages", async () => {
    const { default: sitemap } = await import("./sitemap");
    const urls = sitemap().map((entry) => entry.url);

    expect(urls).toEqual([
      "https://example.com",
      "https://example.com/analyze",
      "https://example.com/about",
    ]);
    expect(urls.join()).not.toMatch(/dashboard|history/);
  });

  it("points crawlers at the sitemap", async () => {
    const { default: robots } = await import("./robots");

    expect(robots().sitemap).toBe("https://example.com/sitemap.xml");
  });
});
