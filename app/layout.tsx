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
  title: "Signature Slam Academy | Hunter Valley Tennis Academy",
  description:
    "Signature Slam Academy is a world-class tennis academy in Hunter Valley offering elite coaching, training programs, events, facilities, and athlete development.",

  keywords: [
    "Signature Slam Academy",
    "Tennis Academy",
    "Hunter Valley",
    "Tennis Coaching",
    "Professional Tennis Training",
    "Tennis Camps",
    "Sports Academy",
  ],

  authors: [
    {
      name: "Signature Slam Academy",
    },
  ],

  openGraph: {
    title: "Signature Slam Academy",
    description:
      "World-class tennis academy in Hunter Valley offering coaching, programs, camps, facilities and events.",
    type: "website",
    locale: "en_US",
    siteName: "Signature Slam Academy",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Signature Slam Academy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Signature Slam Academy",
    description:
      "World-class tennis academy in Hunter Valley.",
    images: ["/og-image.jpg"],
  },

  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}