import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

import PrelineScript from "@/app/components/PrelineScript";
import "@/app/globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EcoSage",
  description: "EcoSage is website tailored to home owneers that compiles energy information and resources into one centralized place.",
  verification: {
    google: "S2s1R_kJiQeduEZokfnbiU3q0-TqsudfWlQGwhX598U",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
      </body>

      <PrelineScript />
      <Analytics />
      <SpeedInsights />
    </html>
  );
}
