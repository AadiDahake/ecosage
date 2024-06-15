"use client";

import Link from "next/link";
import ExportedImage from "next-image-export-optimizer";
import React, { useEffect, useRef } from "react";

import Logo from "@/app/icon.svg";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Navbar({
  currentPage,
  ...props
}: {
  currentPage?:
    | "Why Go Green?"
    | "Savings and Rebates"
    | "Clean Energy Programs"
    | "News"
    | "Carbon Footprint Calculator"
    | "Contact";
} & React.HTMLAttributes<HTMLElement>) {
  let navRef = useRef<HTMLElement>(null);

  const LINKS = [
    {
      name: "Why Go Green?",
      href: "/why-go-green",
    },
    {
      name: "Savings and Rebates",
      href: "/savings-and-rebates",
    },
    {
      name: "Clean Energy Programs",
      href: "/clean-energy-programs",
    },
    {
      name: "News",
      href: "/news",
    },
    {
      name: "Carbon Footprint Calculator",
      href: "/carbon-footprint-calculator",
    },
    {
      name: "Contact",
      href: "/contact",
    },
  ];

  useEffect(() => {
    const changeNavBackgroundOnScroll = () => {
      if (navRef.current === null) return;
      if (window.scrollY > 0) {
        navRef.current.classList.remove("backdrop-blur-sm");
        navRef.current.classList.add(
          "backdrop-blur-md",
          "bg-green-white-200/15",
        );
      } else {
        navRef.current.classList.remove(
          "backdrop-blur-md",
          "bg-green-white-200/15",
        );
        navRef.current.classList.add("backdrop-blur-sm");
      }
    };

    changeNavBackgroundOnScroll();

    window.addEventListener("scroll", changeNavBackgroundOnScroll);

    return () =>
      window.removeEventListener("scroll", changeNavBackgroundOnScroll);
  }, [navRef]);

  return (
    <header
      {...props}
      ref={navRef}
      className={`fixed top-0 z-50 flex w-full flex-wrap py-4 text-sm backdrop-blur-sm transition-all duration-500 md:flex-nowrap md:justify-start ${props.className}`}
    >
      <nav
        className="mx-auto w-[94%] px-[3%] md:flex md:items-center md:justify-between"
        aria-label="Global"
      >
        <div className="flex items-center justify-between">
          <Link href="/" className="size-8 align-middle md:mr-2">
            <ExportedImage
              className="size-full"
              src={Logo}
              alt="Website Logo"
            />
          </Link>
          <Link href="/">
            <p className="flex-none text-2xl font-semibold text-gray-900 hover:text-gray-700">
              EcoSage
            </p>
          </Link>

          <div className="md:hidden">
            <Sheet>
              <SheetTrigger>
                <svg
                  className="size-5 shrink-0"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="3" x2="21" y1="6" y2="6" />
                  <line x1="3" x2="21" y1="12" y2="12" />
                  <line x1="3" x2="21" y1="18" y2="18" />
                </svg>
              </SheetTrigger>
              <SheetContent className="bg-green-white-200">
                <div className="flex flex-col gap-5 pt-1 text-base font-medium">
                  {LINKS.map(({ name, href }) => (
                    <Link
                      key={name}
                      href={href}
                      className={`${currentPage === name ? "text-racing-green-600" : "text-neutral-800"} hover:text-racing-green-700`}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        <div className="hidden grow basis-full overflow-hidden font-medium md:block">
          <div className="mt-0 flex flex-row items-center justify-end gap-5 ps-5 text-right 2xl:text-base">
            {LINKS.map(({ name, href }) => (
              <Link
                key={name}
                href={href}
                className={`${currentPage === name ? "text-racing-green-600" : "text-neutral-800"} hover:text-racing-green-700`}
              >
                {name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
