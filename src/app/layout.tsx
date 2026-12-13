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

const siteUrl = "https://portfolio-pied-alpha-87.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ashish Sharma — Business Analyst & Project Manager | AI, Data Analytics & IoT",
    template: "%s | Ashish Sharma",
  },
  description:
    "Ashish Sharma — Business Analyst, Project Manager & data-driven technologist. Process mapping, business intelligence dashboards, workflow automation, and AI/IoT systems that solve operational challenges and drive measurable business outcomes. NIT Rourkela.",
  keywords: [
    "Ashish Sharma",
    "Ashish Sharma portfolio",
    "Ashish Sharma business analyst",
    "Ashish Sharma project manager",
    "Business Analyst",
    "Project Manager",
    "Process Mapping",
    "Business Analysis",
    "Requirement Gathering",
    "Functional Specifications",
    "Business Intelligence",
    "Power BI dashboard",
    "KPI tracking",
    "Process automation",
    "Workflow automation",
    "AI agents",
    "Data analytics",
    "Data visualization",
    "Time series forecasting",
    "Predictive modeling",
    "SQL",
    "Streamlit",
    "Python",
    "IoT",
    "Enterprise AI",
    "NIT Rourkela business analyst",
    "DRDO project",
  ],
  authors: [{ name: "Ashish Sharma", url: siteUrl }],
  creator: "Ashish Sharma",
  publisher: "Ashish Sharma",
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Ashish Sharma — Portfolio",
    title: "Ashish Sharma — Business Analyst & Project Manager | AI, Data Analytics & IoT",
    description:
      "Business Analyst & Project Manager bridging business strategy with technology through data analytics, process automation, and intelligent systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashish Sharma — Business Analyst & Project Manager",
    description:
      "Bridging business strategy with technology through data analytics, process automation, and intelligent systems.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "Technology",
  applicationName: "Ashish Sharma Portfolio",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ashish Sharma",
  url: siteUrl,
  jobTitle: "Business Analyst & Project Manager",
  email: "ashish051012@gmail.com",
  telephone: "7240668921",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Rourkela",
    addressRegion: "Odisha",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "NIT Rourkela",
  },
  sameAs: [
    "https://github.com/Ashish-Sharma54",
    "https://www.linkedin.com/in/ashish-sharma-796844255",
  ],
  knowsAbout: [
    "Business Analysis",
    "Process Mapping",
    "Requirement Gathering",
    "Functional Specifications",
    "Project Management",
    "Stakeholder Alignment",
    "KPI Tracking",
    "Business Intelligence",
    "Data Analysis",
    "Data Visualization",
    "Workflow Automation",
    "Artificial Intelligence",
    "Internet of Things",
    "Time Series Forecasting",
    "SQL",
    "Python",
  ],
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ashish Sharma Portfolio",
  url: siteUrl,
  description:
    "Business Analyst & Project Manager. Process mapping, business intelligence, workflow automation, and data-driven strategy.",
};

const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ashish Sharma — Business Analysis & Data Strategy",
  url: siteUrl,
  telephone: "7240668921",
  email: "ashish051012@gmail.com",
  priceRange: "$$",
  areaServed: "Worldwide",
  makesOffer: [
    {
      "@type": "Offer",
      name: "Business Analysis & Process Mapping",
    },
    {
      "@type": "Offer",
      name: "Business Intelligence & Reporting",
    },
    {
      "@type": "Offer",
      name: "AI & Workflow Automation",
    },
    {
      "@type": "Offer",
      name: "Product & Project Execution",
    },
    {
      "@type": "Offer",
      name: "Data-Driven Strategy & Forecasting",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <meta
          name="google-site-verification"
          content="sGl1E2UArX4BVB3jT5R9UTP-hlnpVi2shz3SAzToo5s"
        />
        <link rel="canonical" href={siteUrl} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webSiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(professionalServiceJsonLd) }}
        />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
