import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gautham Krishna — Data Science & AI Builder",
  description:
    "Portfolio of Gautham Krishna, data science and machine learning builder crafting unforgettable AI-first experiences.",
  keywords: [
    "Gautham Krishna",
    "Data Science",
    "Machine Learning",
    "AI Portfolio",
    "Product Builder",
  ],
  openGraph: {
    title: "Gautham Krishna — Data Science & AI Builder",
    description:
      "Predictive maintenance, agentic analytics, and AI-first product experiences assembled by Gautham Krishna.",
    url: "https://agentic-f07e410a.vercel.app",
    siteName: "Gautham Krishna Portfolio",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/146015011?v=4",
        width: 512,
        height: 512,
        alt: "Portrait of Gautham Krishna",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gautham Krishna — Data Science & AI Builder",
    description:
      "From PySpark pipelines to Gemini copilots — explore the unforgettable portfolio of Gautham Krishna.",
    images: [
      {
        url: "https://avatars.githubusercontent.com/u/146015011?v=4",
        alt: "Portrait of Gautham Krishna",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="noise-overlay" />
        {children}
      </body>
    </html>
  );
}
