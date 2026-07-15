import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { ThemeProvider } from "@/providers/theme-provider";
import { SmoothScrollProvider } from "@/providers/smooth-scroll-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

const SITE_URL = "https://dataviztayyaba.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Tayyaba — Data Analyst & AI Engineer",
    template: "%s — Tayyaba",
  },
  description:
    "Senior Data & BI Analyst and AI Engineer specializing in Power BI, data engineering, and applied AI — turning raw data into clear, decision-ready signal.",
  keywords: [
    "Data Analyst",
    "Power BI Developer",
    "AI Engineer",
    "Business Intelligence",
    "Data Visualization",
  ],
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: "Tayyaba — Data Analyst & AI Engineer",
    description:
      "Turning raw data into clear, decision-ready signal — Power BI, data engineering, and applied AI.",
    siteName: "Tayyaba",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tayyaba — Data Analyst & AI Engineer",
    description:
      "Turning raw data into clear, decision-ready signal — Power BI, data engineering, and applied AI.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans`}>
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            {children}
            <Footer />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
