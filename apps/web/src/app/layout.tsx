// import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// import { SiteHeader } from "@/components/SiteHeader";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";
import "./theme.css"
import { Suspense } from "react";
// import { SiteFooter } from "@/components/SiteFooter";ps
import { MotionProvider } from "@/components/motion";
import { SiteShell } from "@/components/SiteShell";
import { siteMetadata, siteViewport } from "@/lib/site";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// export const metadata: Metadata = {
//   title: "super-prompt",
//   description:
//     "Score your AI prompts, get a better rewrite, and learn the techniques behind it.",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <Suspense
          fallback={<div className="mx-auto max-w-4xl p-6">Loading...</div>}
        >
          <MotionProvider>
            <SiteShell>{children}
            <Toaster />
            </SiteShell>
          </MotionProvider>
        </Suspense>
      </body>
    </html>
  );
}
export const metadata = siteMetadata;
export const viewport = siteViewport;