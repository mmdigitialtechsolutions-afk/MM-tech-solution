import type { Metadata } from "next";
import "./globals.css";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";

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
  title: "MM Digital Solution Tech | AI Software Development Company Tamil Nadu",
  description:
    "MM Digital Solution Tech — Tamil Nadu's premier AI-first software development company. We build high-performance websites, AI automation, AI agents, mobile apps & custom enterprise software. Founded by Ashok. Contact: +91 9342066892",
  keywords: [
    "MM Digital Solution Tech",
    "software development company Tamil Nadu",
    "AI automation Tamil Nadu",
    "web development India",
    "AI software company",
    "Next.js developer Tamil Nadu",
    "mobile app development Tamil Nadu",
    "enterprise software India",
    "student projects Tamil Nadu",
    "Ashok software developer",
    "mmdigitialtechsolutions",
    "AI agents development",
    "custom software Tamil Nadu",
    "IT company Tamil Nadu",
  ],
  authors: [{ name: "Ashok", url: "https://ak-portfolio-iota.vercel.app/" }],
  creator: "MM Digital Solution Tech",
  publisher: "MM Digital Solution Tech",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "MM Digital Solution Tech | AI Software Development Tamil Nadu",
    description:
      "Tamil Nadu's premier AI-first tech company — websites, AI automation, mobile apps & enterprise software. Talk to our experts today!",
    url: "https://mmsolutionstech.vercel.app",
    siteName: "MM Digital Solution Tech",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/founder.jpg",
        width: 1200,
        height: 630,
        alt: "MM Digital Solution Tech - AI Software Company Tamil Nadu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "MM Digital Solution Tech | AI Software Development Tamil Nadu",
    description:
      "Tamil Nadu's premier AI-first tech company — websites, AI automation, mobile apps & enterprise software.",
    images: ["/founder.jpg"],
  },
  alternates: {
    canonical: "https://mmsolutionstech.vercel.app",
  },
  category: "technology",
  metadataBase: new URL("https://mmsolutionstech.vercel.app"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "MM Digital Solution Tech",
    alternateName: "MM Digital",
    url: "https://mmsolutionstech.vercel.app",
    logo: "https://mmsolutionstech.vercel.app/founder.jpg",
    description:
      "Tamil Nadu's premier AI-first software development company. We build high-performance websites, AI automation, AI agents, mobile apps & custom enterprise software.",
    foundingDate: "2024",
    founder: {
      "@type": "Person",
      name: "Ashok",
      jobTitle: "Founder & CEO",
      url: "https://ak-portfolio-iota.vercel.app/",
      sameAs: [
        "https://www.linkedin.com/in/ashokkumar-k-a78625402/",
        "https://github.com/mmdigitialtechsolutions-afk",
      ],
    },
    address: {
      "@type": "PostalAddress",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-9342066892",
      contactType: "customer service",
      email: "mmdigitialtechsolutions@gmail.com",
      availableLanguage: ["English", "Tamil"],
    },
    sameAs: [
      "https://github.com/mmdigitialtechsolutions-afk",
      "https://www.linkedin.com/in/ashokkumar-k-a78625402/",
    ],
    serviceArea: {
      "@type": "Place",
      name: "India",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Software & AI Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Web Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Automation" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile App Development" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Agents" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Enterprise Software" } },
      ],
    },
  };

  return (
    <html
      lang="en"
      className={`${fontVariables} h-full scroll-smooth antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#050508] text-[#F0F0FF]">
        <main className="flex-1">{children}</main>
        <SpeedInsights />
      </body>
    </html>
  );
}
