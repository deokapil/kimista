import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Sections";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});
const sans = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kimista Pharmaceuticals: dermatology solutions",
    template: "%s | Kimista Pharmaceuticals",
  },
  description:
    "Kimista Pharmaceuticals Pvt. Ltd. develops and markets dermatological solutions for skin and hair, built around what dermatologists look for.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="kimista"
      className={`${display.variable} ${sans.variable}`}
    >
      <body className="font-sans antialiased">
        {children}

        <Footer />
      </body>
    </html>
  );
}
