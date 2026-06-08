import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  title: "Sagar Mohanty — Mathematics Tutor (ISI Bangalore, AIR 8)",
  description:
    "One-on-one tutoring in Calculus, Statistics & Probability, and Linear Algebra. 5,000+ hours teaching IB, A-Level, AP, and university students worldwide. $20 per session.",
  keywords: [
    "math tutor",
    "calculus tutor",
    "statistics tutor",
    "linear algebra tutor",
    "IB math tutor",
    "A-Level math tutor",
    "AP Calculus tutor",
    "ISI Bangalore",
    "Sagar Mohanty",
  ],
  openGraph: {
    title: "Sagar Mohanty — Mathematics Tutor",
    description:
      "ISI Bangalore alum (AIR 8). 5,000+ tutoring hours across IB, A-Level, AP & university math. $20/session.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
