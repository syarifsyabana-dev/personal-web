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
  title: "Muhamad Syarif Sya'bana — Web Developer",
  description:
    "Personal portfolio Muhamad Syarif Sya'bana — Web Developer yang membangun website modern, landing page, web app, dan solusi digital untuk berbagai kebutuhan bisnis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} antialiased`}
    >
      <body className="bg-[#080c1a] text-slate-100 min-h-screen">{children}</body>
    </html>
  );
}
