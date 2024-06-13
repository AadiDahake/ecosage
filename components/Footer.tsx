import Link from "next/link";
import ExportedImage from "next-image-export-optimizer";

import Logo from "@/app/icon.png";

export default function Footer() {
  return (
    <footer className="z-20 mx-auto mt-auto w-full bg-green-950 px-4 pt-8 sm:px-6 lg:px-8">
      <div className="flex w-full flex-col gap-10">
        <div className="flex flex-row justify-center pb-5 lg:pb-0">
          <ExportedImage
            className="size-10 pr-1"
            src={Logo}
            alt="Website Logo"
          />
          <Link
            className="flex text-3xl font-semibold text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
            href="/"
            aria-label="Brand"
          >
            EcoSage
          </Link>
        </div>

        <div className="mx-auto mb-5 grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4">
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/why-go-green"
            >
              Why Go Green?
            </Link>
            <div className="mt-3 flex flex-col gap-2 space-y-1 text-sm">
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#going-green"
              >
                Going Green
              </Link>
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#renewable-energy"
              >
                Renewable Energy
              </Link>
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/why-go-green#the-future"
              >
                The Future
              </Link>
            </div>
          </div>
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/savings-and-rebates"
            >
              Savings and Rebates
            </Link>
            <div className="mt-3 flex flex-col items-center gap-2 space-y-1 text-sm">
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/savings-and-rebates#gov-rebates"
              >
                Gov. Rebates
              </Link>
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/savings-and-rebates#financing"
              >
                Financing
              </Link>
            </div>
          </div>
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/clean-energy-programs"
            >
              Clean Energy Programs
            </Link>
            <div className="mt-3 flex flex-col items-center gap-2 space-y-1 text-sm">
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/clean-energy-programs#the-past"
              >
                The Past
              </Link>
              <Link
                className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                href="/clean-energy-programs#a-timeline"
              >
                Clean Energy
              </Link>
            </div>
          </div>
          <div className="flex flex-col text-center">
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/news"
            >
              News
            </Link>
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/#donate"
            >
              Donate
            </Link>
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/contact"
            >
              Contact Us
            </Link>
            <Link
              className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
              href="/carbon-footprint-calculator"
            >
              Carbon Footprint Calculator
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center justify-center border-t border-gray-500 py-12">
        <p className="text-sm text-gray-300">
          © 2024 EcoSage. All Rights Reserved.
        </p>
        <div className="flex justify-center gap-10 pt-4 text-sm">
          <Link
            className="inline-flex text-gray-300 underline hover:text-gray-200 active:text-white"
            href="/AVTSA-Webmaster-Forms.pdf"
          >
            Webmaster Forms
          </Link>
          <Link
            className="inline-flex text-gray-300 underline hover:text-gray-200 active:text-white"
            href="/sources"
          >
            Sources
          </Link>
        </div>
      </div>
    </footer>
  );
}
