import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import PrelineScript from "@/app/components/PrelineScript";
import { Providers } from "./Providers";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EcoSage",
  description: "EcoSage is website tailored to home owneers that compiles energy information and resources into one centralized place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>

      <PrelineScript />
      <Analytics />
      <SpeedInsights />
    </html>
  );
}
