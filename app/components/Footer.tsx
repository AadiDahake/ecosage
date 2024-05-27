import Image from "next/image";
import Link from "next/link";

import Logo from "@/app/icon.png";

export default function Footer() {
  return (
    <footer className="z-20 mx-auto  mt-auto w-full bg-green-950 px-4 pt-8 sm:px-6 lg:px-8">
      {/* <div className="flex flex-col text-white">
        <div className="flex flex-row">
          <div className="prose prose-invert">
            <h2 className="pt">EcoSage</h2>
            <p>Helping Homeowners</p>
          </div>
        </div>
        <div className="flex flex-row"></div>
      </div> */}
      <div className="flex w-full flex-col lg:flex-row">
        <div className="flex flex-row justify-center pb-5 lg:pb-0">
          <Image className="size-10 pr-1" src={Logo} alt="Website Logo" />
          <Link
            className="flex text-3xl font-semibold text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
            href="/"
            aria-label="Brand"
          >
            EcoSage
          </Link>
        </div>

        <div className="mx-auto mb-5 grid grid-cols-2 gap-8 md:grid-cols-5 lg:gap-4">
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white"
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
              className="mb-2 text-base font-semibold text-white"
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
              className="mb-2 text-base font-semibold text-white"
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
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white"
              href="/news"
            >
              News
            </Link>
          </div>
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white"
              href="/contact-us"
            >
              Contact Us
            </Link>
          </div>
          <div className="text-center">
            <Link
              className="mb-2 text-base font-semibold text-white"
              href="/carbon-footprint-calculator"
            >
              Carbon Footprint Calculator
            </Link>
          </div>
          <div></div>
        </div>
      </div>

      <div className="mt-5 border-t border-gray-700 py-12">
        <div className="flex items-center justify-center gap-x-3">
          <div className="ms-4 space-x-8 text-sm">
            <Link
              className="inline-flex gap-x-2 text-gray-300 hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-600"
              href="/"
            >
              © 2024 EcoSage. All Rights Reserved.
            </Link>
          </div>
        </div>
        <div className="flex items-center justify-center gap-x-3 pt-4">
          <div className="ms-4 space-x-8 text-sm">
            <Link
              className="inline-flex text-gray-300 underline hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-600"
              href="/AVTSA-Webmaster-Forms.pdf"
            >
              Webmaster Forms
            </Link>
            <Link
              className="inline-flex text-gray-300 underline hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-gray-600"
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
