import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WDLE — Website Development Learning Ecosystem | DSVV",
  description:
    "A structured, hands-on learning ecosystem that helps computer science students at Dev Sanskriti Vishwavidyalaya understand web development, build real projects, and publish professional websites with confidence.",
  keywords: [
    "web development",
    "learning platform",
    "HTML CSS JavaScript",
    "DSVV",
    "computer science",
    "student learning",
  ],
  authors: [{ name: "WDLE — Department of Computer Science, DSVV" }],
  openGraph: {
    title: "WDLE — Website Development Learning Ecosystem",
    description:
      "From first line of code to your first live website. Structured learning paths, handbook, practice, projects and deployment guides.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
