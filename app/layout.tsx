import type { Metadata } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import { structuredDataJson } from "@/lib/structured-data";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chetan Rakheja — AI Engineer, Multi-Agent Systems",
  description:
    "AI Engineer with 7+ years of Python automation. Multi-agent orchestration (Claude, Codex, Gemini), agent tooling and MCP, and deterministic verification harnesses.",
  keywords: ["Chetan Rakheja", "AI Engineer", "Multi-Agent Systems", "MCP", "Claude", "Codex", "Gemini", "Agentic Workflows", "Python"],
  authors: [{ name: "Chetan Rakheja" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://chetanrakheja.com",
    siteName: "Chetan Rakheja",
    title: "Chetan Rakheja — AI Engineer, Multi-Agent Systems",
    description: "AI Engineer with 7+ years of Python automation. Multi-agent orchestration (Claude, Codex, Gemini), agent tooling and MCP, and deterministic verification harnesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chetan Rakheja — AI Engineer, Multi-Agent Systems",
    description: "AI Engineer with 7+ years of Python automation. Multi-agent orchestration (Claude, Codex, Gemini), agent tooling and MCP, and deterministic verification harnesses.",
  },
  robots: { index: true, follow: true },
};

// Inlined script prevents flash of wrong theme before React hydrates
const themeScript = `(function(){try{var s=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',s||p);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredDataJson() }} />
      </head>
      <body
        className={`${dmSans.variable} ${jetbrainsMono.variable} antialiased`}
        style={{ fontFamily: "var(--font-dm-sans), DM Sans, system-ui, sans-serif" }}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
