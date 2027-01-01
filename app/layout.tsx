import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://symecleaning.co.nz"),
  title: {
    default: "Syme Cleaning | Property Cleaning Specialists Christchurch",
    template: "%s | Syme Cleaning",
  },
  description: "Specialist carpet, upholstery and window care, plus end-of-tenancy, property handover and weekly commercial cleaning across Christchurch.",
  openGraph: {
    title: "Syme Cleaning | Property Cleaning Specialists Christchurch",
    description: "Carpet, upholstery and window care for homes and workplaces, plus property handover and weekly commercial cleaning.",
    images: ["/og.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Syme Cleaning | Specialist Property Care",
    description: "Carpet, upholstery and window care, end-of-tenancy cleans and weekly commercial cleaning in Christchurch.",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
