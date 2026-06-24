import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, DM_Sans, Space_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/components/providers/LenisProvider";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import PageTransition from "@/components/PageTransition";
import { MandalaBackdrop } from "@/components/VaastuMandala";

const fontDisplay = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  preload: true,
});

const fontBody = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
  preload: true,
});

const fontMono = Space_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-mono",
  display: "swap",
  preload: true,
});

const SITE_URL = "https://www.sanketkalange.in";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | Sanket Kalange & Associates",
    default: "Sanket Kalange & Associates — Architecture Pune",
  },
  description:
    "Award-winning architecture firm based in Pune, India. Residential, commercial, cultural, and adaptive reuse projects across India.",
  keywords: [
    "architecture firm Pune",
    "Indian architecture",
    "Sthapatya Vidya",
    "residential architect Pune",
    "adaptive reuse India",
    "Sanket Kalange",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Sanket Kalange & Associates",
    url: SITE_URL,
    title: "Sanket Kalange & Associates — Architecture Pune",
    description:
      "Space rooted in purpose. Form born from place. Architecture across India since 2012.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanket Kalange & Associates — Architecture Pune",
    description:
      "Space rooted in purpose. Form born from place. Architecture across India since 2012.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": ["ProfessionalService", "LocalBusiness"],
  additionalType: "https://schema.org/Architect",
  name: "Sanket Kalange & Associates",
  description:
    "Architecture firm in Pune, India, fusing Sthapatya Vidya with contemporary practice. Residential, commercial, cultural and adaptive reuse projects.",
  url: SITE_URL,
  email: "studio@sanketkalange.in",
  telephone: "+91-20-4120-8800",
  foundingDate: "2012",
  founder: { "@type": "Person", name: "Sanket Kalange", jobTitle: "Principal Architect" },
  slogan: "Space rooted in purpose. Form born from place.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Studio 4B, Baner Road",
    addressLocality: "Pune",
    addressRegion: "Maharashtra",
    postalCode: "411045",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 18.5333, longitude: 73.85 },
  areaServed: "India",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body className="bg-void font-body text-stone antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
        />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Preloader />
        <CustomCursor />
        <LenisProvider>
          <MandalaBackdrop />
          <Nav />
          <PageTransition>
            <main id="main" className="relative z-card">
              {children}
            </main>
          </PageTransition>
          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}
