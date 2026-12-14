import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { business } from "@/data/business";
import "./globals.css";

export const metadata: Metadata = {
  title: "Classic Service Point | Home Appliance Repair in Indore",
  description:
    "Home appliance repair in Indore for refrigerators, washing machines, air conditioners, LED TVs, and microwaves.",
  applicationName: business.name,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
