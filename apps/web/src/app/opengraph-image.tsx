import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const alt = siteConfig.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The image shown when a link to the site is shared. Built once at build time. */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          color: "white",
          background: "linear-gradient(135deg, #3730a3 0%, #86198f 100%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700 }}>
          {siteConfig.name}
        </div>
        <div style={{ display: "flex", fontSize: 44, marginTop: 24, opacity: 0.9 }}>
          Write better prompts. Get better answers.
        </div>
        <div style={{ display: "flex", fontSize: 30, marginTop: 40, opacity: 0.75 }}>
          Score, rewrite and learn the techniques. Free, no sign-up.
        </div>
      </div>
    ),
    size,
  );
}
