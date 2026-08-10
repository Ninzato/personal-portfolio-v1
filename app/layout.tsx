import type { Metadata } from "next";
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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Ridza Kalimanto",
    "Ninzato",
    "Freelance Web Developer",
    "Web Application Development",
    "Dashboard Development",
    "Point of Sale Systems",
    "Internal Business Applications",
  ],
  authors: [{ name: "Ridza Kalimanto", url: portfolioContent.contact.githubUrl }],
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
        alt: siteTitle,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/og-image.png"],
  },
  verification: {
    google: "66aZLKc0PtYT0wXf3Blu9G0SDm1WsBA0oBE7KY9FFh0",
  },
  alternates: {
    canonical: "/",
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#000000" />
        <meta name="color-scheme" content="light dark" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
        <link rel="icon" type="image/png" sizes="512x512" href="/android-chrome-512x512.png" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              "name": "Ridza Kalimanto",
              "alternateName": "Ninzato",
              "description": siteDescription,
              "url": siteUrl,
              "image": `${siteUrl}/profilePhoto.jpg`,
              "sameAs": socialProfiles,
              "jobTitle": "Freelance Web Developer",
              "knowsAbout": [
                "Web application development",
                "Dashboard development",
                "Point of Sale systems",
                "Internal business applications",
                "Frontend development",
                "Full-stack development"
              ],
              "hasOccupation": {
                "@type": "Occupation",
                "name": "Freelance Web Developer",
                "occupationLocation": {
                  "@type": "Place",
                  "name": "Remote"
                },
                "skills": "Web application development, dashboard development, Point of Sale systems, frontend development, full-stack development"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Ninzato — Ridza Kalimanto",
              "alternateName": "Ninzato Portfolio",
              "url": siteUrl,
              "description": siteDescription,
              "inLanguage": "en-US",
              "about": {
                "@type": "Person",
                "name": "Ridza Kalimanto"
              },
              "author": {
                "@type": "Person",
                "name": "Ridza Kalimanto"
              }
            })
          }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistSans.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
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
