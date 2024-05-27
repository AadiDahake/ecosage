import "@/app/globals.css";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import React from "react";

import PrelineScript from "@/app/components/PrelineScript";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "EcoSage",
  description:
    "EcoSage is website tailored to home owners that compiles energy information and resources into one centralized place.",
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
    <html lang="en">
      <body className={inter.className}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>

      <PrelineScript />
    </html>
  );
}
