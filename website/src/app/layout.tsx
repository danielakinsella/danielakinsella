import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import "./globals.css";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-figtree",
  display: "swap",
});

const siteUrl = "https://danielakinsella.com";
const title = "Daniela Kinsella | Speaker & Principal Engineer, AI Enablement, The New York Times";
const description =
  "Daniela Kinsella is Principal Engineer, AI Enablement, at The New York Times. She speaks and runs workshops on agentic engineering, enterprise AI automation and how AI is changing who builds software. Available for keynotes, technical talks and hands-on team workshops, in English or German.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Daniela Kinsella",
  },
  description,
  applicationName: "Daniela Kinsella",
  authors: [{ name: "Daniela Kinsella", url: siteUrl }],
  creator: "Daniela Kinsella",
  publisher: "Daniela Kinsella",
  keywords: [
    "Daniela Kinsella",
    "Principal Engineer",
    "The New York Times",
    "AI enablement",
    "agentic systems",
    "AI workflow automation",
    "keynote speaker",
    "agentic engineering workshop",
    "AI workshop for engineering teams",
    "engineering speaker",
    "legacy modernization",
    "AWS serverless",
    "software engineer New York",
  ],
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: "Daniela Kinsella",
    title,
    description:
      "Everyone is coding now. I help make it grown-up. Keynotes, technical talks and hands-on workshops on AI agents in production, by a Principal Engineer at The New York Times.",
    locale: "en_US",
    firstName: "Daniela",
    lastName: "Kinsella",
    username: "danielakinsella",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description:
      "Everyone is coding now. I help make it grown-up. Keynotes, technical talks and hands-on workshops on AI agents in production, by a Principal Engineer at The New York Times.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#151515",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${figtree.variable} h-full`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
