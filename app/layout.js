import "./globals.css";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import NavBar from "@/components/navBar";
import Footer from "@/components/footer";
import CartHydrator from "@/components/cartHydrator";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://lenta-store.vercel.app"),
  title: {
    default: "Lenta Store: gaming gear for the whole desk",
    template: "%s | Lenta Store",
  },
  description:
    "Headset, keyboard and mouse for your gaming desk. A demo shop built with Next.js, Zustand and Stripe Checkout.",
  openGraph: {
    title: "Lenta Store: gaming gear for the whole desk",
    description: "Headset, keyboard and mouse for your gaming desk.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="flex min-h-screen flex-col">
        <CartHydrator />
        <NavBar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-5 sm:px-8">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
