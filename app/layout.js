import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "JG University — Excellence by Choice",
  description:
    "JG University is a new-age, tech-driven university in Ahmedabad offering UGC-approved undergraduate, postgraduate, and doctoral programmes designed for future industry demand.",
  keywords: [
    "JG University",
    "Ahmedabad university",
    "BBA",
    "MBA",
    "B.Tech",
    "BCA",
    "higher education India",
  ],
  openGraph: {
    title: "JG University — Excellence by Choice",
    description:
      "A new-age, tech-driven university in Ahmedabad offering future-ready programmes.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
