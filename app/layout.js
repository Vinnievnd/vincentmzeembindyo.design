import { Plus_Jakarta_Sans, JetBrains_Mono, Caveat } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  variable: "--font-mono",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-caveat",
  display: "swap",
});

export const metadata = {
  title: "Vincent Mzee Mbindyo — Product Designer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} ${caveat.variable}`} suppressHydrationWarning>
      <head>
        {/* Source Serif 4 is loaded with the exact Google Fonts URL the static site uses
            (rather than next/font): that request returns the font without its optical-size
            axis, which is the heavier heading look the designs were made with. The
            variable/next/font version renders large serif headings lighter and narrower. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,opsz,wght,8..60,200..900;1,8..60,200..900&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <Nav />
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
