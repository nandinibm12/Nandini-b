"use client";
import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });

export const metadata: Metadata = {
  title: "Nandini B Mathapati — Developer Portfolio",
  description: "Portfolio of Nandini B Mathapati, Trainee System Engineer focused on Python, SQL, backend development and cloud operations.",
  keywords: ["Nandini B Mathapati", "Python Developer", "Trainee System Engineer", "SQL", "Cloud Operations", "FastAPI"],
  authors: [{ name: "Nandini B Mathapati" }],
  openGraph: { title: "Nandini B Mathapati — Developer Portfolio", description: "Python, SQL, backend development and cloud operations.", type: "website" },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${fraunces.variable} ${dmSans.variable}`}>
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>{children}</ThemeProvider>
  </body></html>;
}