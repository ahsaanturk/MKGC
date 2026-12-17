import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";
import "./editorial.css";

export const metadata: Metadata = {
  title: { default: "MK Group of Companies", template: "%s | MK Group of Companies" },
  description: "Explore MK Group's companies, educator profiles, and creative services.",
  icons: { icon: "/images/mk-logo-gold.jpg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      {/* Browser extensions can add attributes to body before React hydrates. */}
      <body suppressHydrationWarning>
        <a href="#main" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
