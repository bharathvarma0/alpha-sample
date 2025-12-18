import type { Metadata } from "next";
import { Inter, Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});
const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alpha Digital — Web & Mobile Development",
  description: "We craft scalable digital products that grow businesses. Full-stack web & mobile engineering • UX that converts • 24/7 delivery-ready teams",
};

import { Navbar } from "@/components/navbar";
import CustomCursor from "@/components/CustomCursor";
import { GetQuoteProvider } from "@/components/GetQuoteContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} ${playfair.variable} ${poppins.variable}`}>
        <GetQuoteProvider>
          <CustomCursor />
          <Navbar />
          {children}
        </GetQuoteProvider>
      </body>
    </html>
  );
}

