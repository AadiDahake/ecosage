import "@/app/globals.css";

import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import React from "react";

import PrelineScript from "@/app/components/PrelineScript";

export const metadata: Metadata = {
  title: "EcoSage",
  description:
    "EcoSage is website tailored to home owners that compiles energy information and resources into one centralized place.",
  verification: {
    google: "S2s1R_kJiQeduEZokfnbiU3q0-TqsudfWlQGwhX598U",
  },
};

const scandia = localFont({
  src: [
    {
      path: "../public/fonts/Scandia-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Scandia-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../public/fonts/Scandia-RegularItalic.woff2",
      weight: "400",
      style: "italic",
    },
    {
      path: "../public/fonts/Scandia-BoldItalic.woff2",
      weight: "700",
      style: "italic",
    },
    {
      path: "../public/fonts/Scandia-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Scandia-MediumItalic.woff2",
      weight: "500",
      style: "italic",
    },
    {
      path: "../public/fonts/Scandia-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../public/fonts/Scandia-LightItalic.woff2",
      weight: "300",
      style: "italic",
    },
  ],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={scandia.className}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>

      <PrelineScript />
    </html>
  );
}
