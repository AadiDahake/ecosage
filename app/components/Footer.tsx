import Link from "next/link";
import Image from "next/image";

import Logo from "@/app/icon.png";

export default function Footer() {
  return (
    <footer className="bg-green-950 z-[20]  w-full pt-8 px-4 sm:px-6 lg:px-8 mx-auto mt-auto">
      {/* <div className="flex flex-col text-white">
        <div className="flex flex-row">
          <div className="prose prose-invert">
            <h2 className="pt">EcoSage</h2>
            <p>Helping Homeowners</p>
          </div>
        </div>
        <div className="flex flex-row"></div>
      </div> */}
      <div className="flex flex-col lg:flex-row w-full">
        <div className="flex flex-row justify-center pb-5 lg:pb-0">
          <Image className="w-10 h-10 pr-1" src={Logo} alt="Website Logo" />
          <Link
            className="flex text-3xl font-semibold text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
            href="/"
            aria-label="Brand"
          >
            EcoSage
          </Link>
        </div>

        <div className="ml-auto mr-auto gap-8 lg:gap-4 mb-5 grid grid-cols-2 md:grid-cols-5">
          <div className="text-center">
            <Link
              className="text-base font-semibold text-white mb-2"
              href="/why-go-green"
            >
              Why Go Green?
            </Link>
            <div className="flex flex-col gap-2 mt-3 space-y-1 text-sm">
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
              className="text-base font-semibold text-white mb-2"
              href="/savings-and-rebates"
            >
              Savings and Rebates
            </Link>
            <div className="flex flex-col items-center gap-2 mt-3 space-y-1 text-sm">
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
              className="text-base font-semibold text-white mb-2"
              href="/clean-energy-programs"
            >
              Clean Energy Programs
            </Link>
            <div className="flex flex-col items-center gap-2 mt-3 space-y-1 text-sm">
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
              className="text-base font-semibold text-white mb-2"
              href="/news"
            >
              News
            </Link>
          </div>
          <div className="text-center">
            <Link
              className="text-base font-semibold text-white mb-2"
              href="/contact-us"
            >
              Contact Us
            </Link>
          </div>
          <div className="text-center">
            <Link
              className="text-base font-semibold text-white mb-2"
              href="/carbon-footprint-calculator"
            >
              Carbon Footprint Calculator
            </Link>
          </div>
          <div></div>
        </div>
      </div>

      <div className="py-12 mt-5 border-t border-gray-700">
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
              href="/AVTSA-Webmaster-Forms.pdf"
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
