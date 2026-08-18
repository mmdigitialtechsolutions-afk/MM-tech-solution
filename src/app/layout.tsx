import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const fontVariables = `${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`;

export const metadata: Metadata = {
  title: "MM Digital Solutions | Premium AI-First Tech Agency Tamil Nadu",
  description:
    "Tamil Nadu's premium tech startup delivering software development, high-performance websites, AI automations, AI agents, and customized student & company projects.",
  keywords:
    "software development, AI automation, web development, Tamil Nadu, Coimbatore, student projects, enterprise software",
  authors: [{ name: "MM Digital Solutions" }],
  openGraph: {
    title: "MM Digital Solutions",
    description: "AI-First Tech Agency — Tamil Nadu",
    type: "website",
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
      className={`${fontVariables} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#050508] text-[#F0F0FF]">
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
