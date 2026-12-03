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
  title: "Vivek Hospital — Multispecialty Healthcare | Your Health, Our Happiness",
  description:
    "Vivek Hospital is a 150-bed multispecialty hospital in New Delhi offering 24×7 emergency care, cardiology, orthopedics, neurology, pediatrics and 12+ speciality departments with 60+ expert doctors.",
  keywords: [
    "Vivek Hospital",
    "multispecialty hospital",
    "hospital in New Delhi",
    "24x7 emergency",
    "book doctor appointment",
    "cardiology",
    "orthopedics",
    "pediatrics",
  ],
  authors: [{ name: "Vivek Hospital" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Vivek Hospital — Your Health, Our Happiness",
    description:
      "Advanced, affordable and compassionate multispecialty healthcare. Book appointments online with 60+ expert doctors across 12 specialities.",
    siteName: "Vivek Hospital",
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
