import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";
import PortfolioAIChat from "@/components/PortfolioAIChat";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: `${portfolioData.personal.fullName} • Freelance Designer & Developer`,
  description: portfolioData.personal.aboutPhrase,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="bg-[#141516] font-sans text-[#1c1d20] selection:bg-[#455CE9] selection:text-white">
        {children}
        <PortfolioAIChat />
      </body>
    </html>
  );
}
