import Link from "next/link";
import Image from "next/image";

import Logo from "@/app/icon.png";

export default function Footer() {
  return (
    <footer className="z-[20] bg-gradient-to-b from-neutral-700 to-black w-full pt-8 px-4 sm:px-6 lg:px-8 mx-auto mt-auto">
      <div className="flex flex-col lg:flex-row w-full">
        <div className="flex flex-row justify-center">
          <Image className="w-10 h-10 pr-1" src={Logo} alt="Website Logo" />
          <Link
            className="flex text-3xl font-semibold text-white dark:focus:outline-none dark:focus:ring-1 dark:focus:ring-gray-600"
            href="/"
            aria-label="Brand"
          >
            EcoSage
          </Link>
        </div>

        <div className="ml-auto mr-auto lg:mr-[3%] gap-10 mb-5 flex flex-row">
          <div className="text-right">
            <Link className="text-base font-semibold text-white mb-2" href="/">
              Why Go Green?
            </Link>
            <div className="flex flex-col items-center gap-2 mt-3 space-y-1 text-sm">
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#going-green"
              >
                Going Green
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#renewable-energy"
              >
                Renewable Energy
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#the-future"
              >
                The Future
              </Link>
            </div>
          </div>
          <div className="text-right">
            <Link className="text-base font-semibold text-white mb-2" href="/">
              Savings and Rebates
            </Link>
            <div className="flex flex-col items-center gap-2 mt-3 space-y-1 text-sm">
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#going-green"
              >
                Going Green
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#renewable-energy"
              >
                Renewable Energy
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#the-future"
              >
                The Future
              </Link>
            </div>
          </div>
          <div className="text-right">
            <Link className="text-base font-semibold text-white mb-2" href="/">
              Reduce Your Impact
            </Link>
            <div className="flex flex-col items-center gap-2 mt-3 space-y-1 text-sm">
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#going-green"
              >
                Going Green
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#renewable-energy"
              >
                Renewable Energy
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#the-future"
              >
                The Future
              </Link>
            </div>
          </div>
          <div className="text-right">
            <Link className="text-base font-semibold text-white mb-2" href="/">
              Clean Energy Programs
            </Link>
            <div className="flex flex-col items-center gap-2 mt-3 space-y-1 text-sm">
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#going-green"
              >
                Going Green
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#renewable-energy"
              >
                Renewable Energy
              </Link>
              <Link
                className="inline-flex gap-x-2 text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#the-future"
              >
                The Future
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 mt-5 border-t border-gray-200 dark:border-gray-700">
        <div className="flex justify-center items-center gap-x-3">
          <div className="space-x-8 text-sm ms-4">
            <Link
              className="inline-flex gap-x-2 text-gray-300 hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-600"
              href="/"
            >
              © 2024 EcoSage. All Rights Reserved.
            </Link>
          </div>
        </div>
        <div className="flex justify-center items-center gap-x-3 pt-4">
          <div className="space-x-8 text-sm ms-4">
            <Link
              className="underline inline-flex text-gray-300 hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-600"
              href="/webmaster-forms"
            >
              Webmaster Forms
            </Link>
            <Link
              className="underline inline-flex text-gray-300 hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-600"
              href="/sources"
            >
              Sources
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
