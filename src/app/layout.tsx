import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MotionProvider from "./motion/MotionProvider";
import ScrollProgress from "./components/ScrollProgress";
import { CONTACT_INFO } from "@/constants";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const title = "Pedro Henrique Oliveira | Frontend Engineer";
const description = "Frontend engineer specializing in React, Next.js, TypeScript, and design systems, with full-stack experience. Based in Brazil and open to remote work worldwide.";

export const metadata: Metadata = {
  title: { default: title, template: "%s | Pedro Henrique Oliveira" },
  description,
  openGraph: { title, description, type: "website", locale: "en" },
};

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Pedro Henrique Oliveira",
  jobTitle: "Frontend Engineer",
  description,
  address: { "@type": "PostalAddress", addressLocality: "Curitiba", addressCountry: "BR" },
  knowsAbout: ["React", "Next.js", "TypeScript", "Design systems", "Full-stack development"],
  sameAs: CONTACT_INFO.filter(({ type }) => type === "github" || type === "linkedin").map(({ href }) => href),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" id="top" data-scroll-behavior="smooth">
      <body
        className={`${ibmPlexMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <a className="skip" href="#main">Skip to content</a>
        <MotionProvider>
          <ScrollProgress />
          <div className="container">
            <Header />
            {children}
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
