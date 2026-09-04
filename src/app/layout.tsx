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
    default: "Ashish Sharma — AI/ML & Data Science Freelancer | IoT Developer | Data Analyst",
    template: "%s | Ashish Sharma",
  },
  description:
    "Ashish Sharma — Freelance AI/ML Engineer, Data Analyst & Data Scientist in India. Hire me for machine learning models, data analysis, data visualization, dashboards, full-stack web apps and data automation. NIT Rourkela, 31+ open-source projects.",
  keywords: [
    "Ashish Sharma",
    "Ashish Sharma portfolio",
    "Ashish Sharma freelancer",
    "AI ML freelancer India",
    "Machine learning freelancer",
    "Data analyst freelancer",
    "Data scientist India",
    "Data analysis services",
    "Data visualization",
    "data analytics freelancer",
    "Python developer",
    "freelance Python developer India",
    "TensorFlow engineer",
    "IoT developer India",
    "full stack developer freelancer",
    "data entry automation",
    "dashboard developer",
    "NIT Rourkela data science",
    "AI engineer",
    "machine learning",
    "deep learning",
    "NLP",
    "computer vision",
    "time series forecasting",
    "predictive modeling",
    "SQL",
    "Pandas",
    "FastAPI",
    "Next.js developer",
    "ESP32",
    "DRDO ML project",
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
    title: "Ashish Sharma — AI/ML & Data Science Freelancer | IoT Developer",
    description:
      "Freelance AI/ML Engineer, Data Analyst & Data Scientist. Machine learning models, data analysis, visualization, dashboards, full-stack apps & automation.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ashish Sharma — AI/ML & Data Science Freelancer",
    description:
      "Freelance AI/ML Engineer, Data Analyst & Data Scientist. Hire me for ML models, data analysis, dashboards & data automation.",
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
  jobTitle: "AI/ML Engineer, Data Scientist & IoT Developer",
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
    "Machine Learning",
    "Deep Learning",
    "Data Analysis",
    "Data Visualization",
    "Artificial Intelligence",
    "Internet of Things",
    "Full Stack Development",
    "Time Series Forecasting",
    "Python",
    "TensorFlow",
  ],
};

const webSiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Ashish Sharma Portfolio",
  url: siteUrl,
  description:
    "Freelance AI/ML Engineer, Data Analyst & Data Scientist. Hire me for machine learning, data analysis, visualization, and data automation.",
};

const professionalServiceJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Ashish Sharma — AI/ML & Data Freelancing",
  url: siteUrl,
  telephone: "7240668921",
  email: "ashish051012@gmail.com",
  priceRange: "$$",
  areaServed: "Worldwide",
  makesOffer: [
    {
      "@type": "Offer",
      name: "Machine Learning & AI Development",
    },
    {
      "@type": "Offer",
      name: "Data Analysis & Visualization",
    },
    {
      "@type": "Offer",
      name: "Full-Stack Web Development",
    },
    {
      "@type": "Offer",
      name: "Data Entry & Automation",
    },
    {
      "@type": "Offer",
      name: "IoT Solutions",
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
