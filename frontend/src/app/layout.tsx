import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MatrixBackground } from "../components/ui/MatrixBackground";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEON CAPITAL // Advanced Quantitative & Risk Terminal",
  description: "Institutional-grade AI stock forecasting, factor attribution, multi-agent debates, and Value-at-Risk (VaR) telemetry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} dark h-full bg-[#0C0D0D] text-[#EDEDED] antialiased`}>
      <body className="h-full bg-[#0C0D0D] font-sans antialiased">
        <MatrixBackground />
        {children}
      </body>
    </html>
  );
}
