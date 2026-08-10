import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { portfolioContent } from "@/content/portfolio";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const siteUrl = "https://ridzakalimanto.me";
const siteTitle = "Ridza Kalimanto — Freelance Web Developer";
const siteDescription =
  "Freelance web developer building dashboards, Point of Sale systems, admin panels, and internal web applications for growing businesses.";
const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;
const profilePageId = `${siteUrl}/#profile-page`;
const socialProfiles = [
  portfolioContent.contact.githubUrl,
  portfolioContent.contact.linkedinUrl,
].filter((url) => {
  try {
    return new URL(url).protocol === "https:";
  } catch {
    return false;
  }
});
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: siteUrl,
      name: siteTitle,
      description: siteDescription,
      inLanguage: "en-US",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/profilePhoto.jpg`,
      },
      hasPart: portfolioContent.projects.map((project) => ({
        "@type": "CreativeWork",
        "@id": `${siteUrl}/#${project.id}`,
        name: project.title,
        description: project.overview,
        url: `${siteUrl}/#${project.id}`,
        image: project.image ? `${siteUrl}${project.image}` : undefined,
        creator: { "@id": personId },
        keywords: project.technologies.join(", "),
        about: project.category,
      })),
    },
    {
      "@type": "Person",
      "@id": personId,
      name: "Ridza Kalimanto",
      alternateName: "Ninzato",
      description: siteDescription,
      url: siteUrl,
      image: `${siteUrl}/profilePhoto.jpg`,
      sameAs: socialProfiles,
      jobTitle: "Freelance Web Developer",
      knowsLanguage: ["English", "Indonesian", "Malay"],
      knowsAbout: [
        "Web application development",
        "Dashboard development",
        "Point of Sale systems",
        "Internal business applications",
        "Frontend development",
        "Full-stack development",
      ],
      hasOccupation: {
        "@type": "Occupation",
        name: "Freelance Web Developer",
        occupationLocation: {
          "@type": "Place",
          name: "Remote worldwide",
        },
        skills:
          "Web application development, dashboard development, Point of Sale systems, frontend development, full-stack development",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Web development services",
        itemListElement: portfolioContent.services.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            description: service.description,
            provider: { "@id": personId },
            areaServed: "Worldwide",
          },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: siteUrl,
      name: "Ninzato — Ridza Kalimanto",
      alternateName: "Ninzato Portfolio",
      description: siteDescription,
      inLanguage: "en-US",
      author: { "@id": personId },
      about: { "@id": personId },
      publisher: { "@id": personId },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  applicationName: "Ninzato Portfolio",
  keywords: [
    "Ridza Kalimanto",
    "Ninzato",
    "Freelance Web Developer",
    "Web Application Development",
    "Dashboard Development",
    "Point of Sale Systems",
    "Internal Business Applications",
  ],
  authors: [{ name: "Ridza Kalimanto", url: siteUrl }],
  creator: "Ridza Kalimanto",
  publisher: "Ridza Kalimanto",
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
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ninzato — Ridza Kalimanto",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ridza Kalimanto freelance web developer portfolio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [
      {
        url: "/og-image.png",
        alt: "Ridza Kalimanto freelance web developer portfolio",
      },
    ],
  },
  verification: {
    google: "66aZLKc0PtYT0wXf3Blu9G0SDm1WsBA0oBE7KY9FFh0",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
