import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ConditionalNavbar } from "@/components/layout/conditional-navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nikhil Singh — Automation & AI Engineer",
  description:
    "Software engineer building automation systems and AI-first products. BrowserStack · NIT Jamshedpur · Python · TypeScript · Kubernetes · LangChain.",
  keywords: ["automation engineer", "AI engineer", "Python", "TypeScript", "Kubernetes", "LangChain", "BrowserStack"],
  authors: [{ name: "Nikhil Singh", url: "https://github.com/codewithnick" }],
  openGraph: {
    title: "Nikhil Singh — Automation & AI Engineer",
    description: "I build things that automate, observe, and ship.",
    url: "https://codewithnick.vercel.app",
    siteName: "Nikhil Singh",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nikhil Singh — Automation & AI Engineer",
    description: "I build things that automate, observe, and ship.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <div className="bg-glows" aria-hidden="true">
          <div className="bg-glow-1" />
          <div className="bg-glow-2" />
        </div>
        <div className="relative z-10">
          <ConditionalNavbar />
          {children}
        </div>
      </body>
    </html>
  );
}
