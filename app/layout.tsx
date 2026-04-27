import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import "./globals.css";

const headingFont = Baloo_2({
  subsets: ["latin"],
  variable: "--font-head",
});

const bodyFont = Nunito({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Joy XU | Playful CS Portfolio",
  description:
    "An expressive and optimistic full-stack personal website by a final-year UNSW Computer Science student.",
  keywords: ["UNSW", "Computer Science", "Next.js", "Portfolio", "Full-stack"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>{children}</body>
    </html>
  );
}
