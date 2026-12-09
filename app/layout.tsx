import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import SiteChrome from "@/components/SiteChrome";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  title: "ELEMEN INDIA - Security, CCTV & IT Solutions",
  description:
    "Elemen India — Mumbai based specialists in CCTV, access control, visitor management, and IT infrastructure across India.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={montserrat.variable}>
      <body className={montserrat.className}>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
