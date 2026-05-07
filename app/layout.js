import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata = {
  title: "Naman | Video Editor & Filmmaker",
  description: "Professional video editor specializing in corporate films, brand ads, and digital-first content. Helping brands communicate clearly and look premium.",
  keywords: ["video editor", "corporate films", "brand videos", "digital campaigns", "filmmaker"],
  openGraph: {
    title: "Naman | Video Editor & Filmmaker",
    description: "Crafting high-impact videos for modern brands",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
