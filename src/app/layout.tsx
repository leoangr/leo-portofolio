import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { frontendDomain } from "@/utils/export.env";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Leo Anggoro | Web Developer ",
  description: "fullstack developer and product builder who helps clients turn ideas into scalable digital products and modern web applications.",
  icons: {
    icon: "/icon/favicon.ico",
    apple: "/icon/favicon.ico",
  },
  alternates: {
    canonical: frontendDomain,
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
        {children}
      </body>
    </html>
  );
}
