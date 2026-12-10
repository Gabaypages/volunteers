import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://volunteers.betterpangasinan.org"),
  title: {
    default: "Better Pangasinan Volunteers — Provincial Civic Tech Chapter",
    template: "%s | Better Pangasinan Volunteers",
  },
  description:
    "Join Pangasinan developers, researchers, designers, localizers, and educators building open civic tools for our 44 municipalities and 4 cities.",
  keywords: [
    "Better Pangasinan",
    "Pangasinan Volunteers",
    "Pangasinan Civic Tech",
    "Open Data Pangasinan",
    "Pangasinan LGU Transparency",
    "Dagupan",
    "Lingayen",
    "Urdaneta",
    "Alaminos",
    "San Carlos",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://volunteers.betterpangasinan.org",
    siteName: "Better Pangasinan Volunteers",
    title: "Better Pangasinan Volunteers — Provincial Civic Tech Chapter",
    description:
      "Join Pangasinan developers, researchers, designers, localizers, and educators building open civic tools for our 44 municipalities and 4 cities.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Better Pangasinan Volunteers — Build the public tools Pangasinan deserves",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Better Pangasinan Volunteers — Provincial Civic Tech Chapter",
    description:
      "Join Pangasinan developers, researchers, designers, localizers, and educators building open civic tools for our 44 municipalities and 4 cities.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/favicon.png",
    apple: "/logo.png",
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Better Pangasinan Volunteers",
      url: "https://volunteers.betterpangasinan.org",
      logo: "https://volunteers.betterpangasinan.org/logo.png",
      areaServed: {
        "@type": "AdministrativeArea",
        name: "Pangasinan, Philippines",
      },
      sameAs: [
        "https://www.betterpangasinan.org",
        "https://github.com/jadolation/betterPangasinan",
        "https://discord.gg/g2gkaVBzb",
      ],
    },
    {
      "@type": "WebSite",
      name: "Better Pangasinan Volunteers",
      url: "https://volunteers.betterpangasinan.org",
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "#01407f",
          colorForeground: "#13202c",
          colorBackground: "#ffffff",
          borderRadius: "0.75rem",
          fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
        },
        elements: {
          card: "shadow-none border border-[#dbe3ec]",
          formButtonPrimary:
            "bg-[#fbc711] text-[#142230] hover:bg-[#ffd338] font-bold rounded-full",
        },
      }}
    >
      <html lang="en">
        <head>
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link
            rel="preconnect"
            href="https://fonts.gstatic.com"
            crossOrigin="anonymous"
          />
          <link
            href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap"
            rel="stylesheet"
          />
        </head>
        <body>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
          />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
