import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ReactNode } from "react";
import { Navbar } from "../components/navbar.client";
import { Footer } from "../components/footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Archana Yogi – Professional Psychologist & Mental Wellness Expert",
  description:
    "Compassionate, evidence-based psychological care by Archana Yogi, specializing in anxiety, depression, stress management, emotional well-being, and personal growth.",
  metadataBase: new URL("https://example.com"),
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    title: "Archana Yogi – Professional Psychologist & Mental Wellness Expert",
    description:
      "Confidential, patient-centered therapy helping individuals move from distress to resilience and emotional well-being.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <div className="flex-1 flex flex-col">
          <Navbar />
          <main className="flex-1">
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
              {children}
            </div>
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
