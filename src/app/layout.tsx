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
  metadataBase: new URL("https://nexlinkhealthcare.com"),
  title: {
    default: "Medicare.ET | Affordable Treatment in India",
    template: "%s | Medicare.ET",
  },
  description:
    "Medicare.ET helps East African patients access quality, affordable treatment in India with complete coordination support.",
  openGraph: {
    title: "Medicare.ET | Affordable Treatment in India",
    description:
      "Trusted treatment coordination, partner hospitals, and patient-first support from consultation to recovery.",
    url: "https://nexlinkhealthcare.com",
    siteName: "Medicare.ET",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Medicare.ET | Affordable Treatment in India",
    description:
      "Access trusted hospitals in India with end-to-end healthcare travel coordination.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
