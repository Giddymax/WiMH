import type { Metadata } from "next";
import { Alegreya_Sans, Fraunces } from "next/font/google";
import "./globals.css";

const body = Alegreya_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "700", "800"],
  display: "swap"
});

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap"
});

export const metadata: Metadata = {
  applicationName: "Who Is My Helper",
  title: "Who Is My Helper | Supporting Lives, Empowering Futures",
  description:
    "A Ghana-rooted NGO supporting vulnerable children, families, and young people through care, education, relief, and empowerment.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/icon.png",
    apple: "/icon.png"
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Who Is My Helper",
    description:
      "Supporting Lives, Empowering Futures through Ghana-rooted care, education, relief, and empowerment.",
    url: "/",
    siteName: "Who Is My Helper",
    type: "website",
    locale: "en_GH",
    images: [{ url: "/logo.png", width: 1200, height: 1200, alt: "Who Is My Helper logo" }]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  twitter: {
    card: "summary_large_image",
    title: "Who Is My Helper",
    description:
      "Supporting Lives, Empowering Futures through Ghana-rooted care, education, relief, and empowerment.",
    images: ["/logo.png"]
  }
};

export const viewport = {
  themeColor: "#173760"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
