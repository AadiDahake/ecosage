"use client";

import Link from "next/link";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function NotFound() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Navbar currentPage="Contact" />

      <div className="flex h-screen flex-col items-center justify-center gap-2">
        <h1 className="text-6xl font-bold">404</h1>
        <h2 className="text-4xl font-semibold">Page Not Found</h2>
        <p className="pt-2 text-lg">
          We&apos;re sorry, we couldn&apos;t find the page you requested.
        </p>
        <Link className="link" href="/">
          Return to the home page
        </Link>
        <p />
      </div>

      <Footer />
    </main>
  );
}
