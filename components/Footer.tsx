import Link from "next/link";
import ExportedImage from "next-image-export-optimizer";

import Logo from "@/app/icon.svg";

export default function Footer() {
  const LINKS: {
    title: string;
    url: string;
    sublinks: { title: string; url: string }[];
  }[] = [
    {
      title: "Why Go Green?",
      url: "/why-go-green",
      sublinks: [
        { title: "Going Green", url: "/why-go-green#going-green" },
        { title: "Renewable Energy", url: "/why-go-green#renewable-energy" },
        { title: "The Future", url: "/why-go-green#the-future" },
      ],
    },
    {
      title: "Savings and Rebates",
      url: "/savings-and-rebates",
      sublinks: [
        { title: "Gov. Rebates", url: "/savings-and-rebates#gov-rebates" },
        { title: "Financing", url: "/savings-and-rebates#financing" },
      ],
    },
    {
      title: "Clean Energy Programs",
      url: "/clean-energy-programs",
      sublinks: [
        { title: "The Past", url: "/clean-energy-programs#the-past" },
        { title: "Clean Energy", url: "/clean-energy-programs#a-timeline" },
      ],
    },
    { title: "News", url: "/news", sublinks: [] },
    { title: "Donate", url: "/#donate", sublinks: [] },
    { title: "Contact Us", url: "/contact", sublinks: [] },
    {
      title: "Carbon Footprint Calculator",
      url: "/carbon-footprint-calculator",
      sublinks: [],
    },
  ];

  return (
    <footer className="z-20 mx-auto mt-auto w-full bg-green-950 px-4 pt-8 sm:px-6 lg:px-8">
      <div className="flex w-full flex-col gap-10">
        <div className="mb-5 flex flex-row justify-center gap-2 lg:mb-0">
          <ExportedImage className="size-10" src={Logo} alt="Website Logo" />
          <Link
            className="flex text-3xl font-semibold text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
            href="/"
            aria-label="Brand"
          >
            EcoSage
          </Link>
        </div>

        {/* <div className="mx-auto mb-5 grid grid-cols-2 gap-10 sm:grid-cols-3 md:grid-cols-4"> */}
        <div className="mx-auto mb-5 flex w-[94%] max-w-[70rem] flex-wrap justify-evenly gap-x-3 gap-y-8">
          {LINKS.filter((link) => link.sublinks.length > 0).map((link) => (
            <div key={link.url} className="grow basis-36 text-center">
              <Link
                className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
                href={link.url}
              >
                {link.title}
              </Link>
              <div className="mt-3 flex flex-col items-center gap-2 space-y-1 text-sm">
                {link.sublinks.map((sublink) => (
                  <Link
                    key={sublink.url}
                    className="text-gray-300 hover:text-white focus:outline-none focus:ring-1 focus:ring-gray-600"
                    href={sublink.url}
                  >
                    {sublink.title}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <div className="flex grow basis-36 flex-col text-center">
            {LINKS.filter((link) => link.sublinks.length === 0).map((link) => (
              <Link
                key={link.url}
                className="mb-2 text-base font-semibold text-white hover:text-gray-200 active:text-gray-300"
                href={link.url}
              >
                {link.title}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-col items-center justify-center border-t border-gray-500 py-12">
        <p className="text-sm text-gray-300">
          © 2024 EcoSage. All Rights Reserved.
        </p>
        <div className="flex justify-center gap-7 pt-4 text-sm">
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
          <Link
            className="inline-flex text-gray-300 underline hover:text-gray-200 active:text-white"
            href="/about"
          >
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
