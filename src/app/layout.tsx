import type { Metadata } from "next";
import { Geist, Space_Mono } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "qlabs | software studio for apps, web apps and AI",
  description:
    "qlabs designs, builds and launches iOS and Android apps, web apps, SaaS and AI products. Fixed quotes, weekly builds, code you own.",
  metadataBase: new URL("https://qlabs.studio"),
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90' fill='white'>q</text></svg>",
  },
  openGraph: {
    title: "qlabs | software studio for apps, web apps and AI",
    description:
      "qlabs designs, builds and launches iOS and Android apps, web apps, SaaS and AI products. Fixed quotes, weekly builds, code you own.",
    type: "website",
    url: "https://qlabs.studio",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.variable} ${spaceMono.variable} antialiased`}>{children}</body>
    </html>
  );
}
