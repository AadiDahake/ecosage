"use client";

import { Dialog } from "@headlessui/react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

import Logo from "@/app/icon.png";

export default function Navbar() {
  let [isOpen, setIsOpen] = useState(false);
  let navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const closeDialogOnLargeScreen = () => {
      if (window.innerWidth >= 640) {
        setIsOpen(false);
      }
    };

    const changeNavBackgroundOnScroll = () => {
      if (navRef.current === null) return;
      if (window.scrollY > 0) {
        navRef.current.classList.add("bg-green-white-200/25");
      } else {
        navRef.current.classList.remove("bg-green-white-200/25");
      }
    };

    window.addEventListener("resize", closeDialogOnLargeScreen);
    window.addEventListener("scroll", changeNavBackgroundOnScroll);

    return () => {
      window.removeEventListener("resize", closeDialogOnLargeScreen);
      window.removeEventListener("scroll", changeNavBackgroundOnScroll);
    };
  }, [navRef]);

  return (
    <div>
      <header
        ref={navRef}
        className="fixed top-0 z-50 flex w-full flex-wrap py-4 text-sm backdrop-blur-xl md:flex-nowrap md:justify-start"
      >
        <nav
          className="mx-auto w-[94%] px-[3%] md:flex md:items-center md:justify-between"
          aria-label="Global"
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="size-9">
              <Image className="size-9 pr-1" src={Logo} alt="Website Logo" />
            </Link>
            <Link href="/">
              <p className="flex-none text-2xl font-semibold text-gray-900 hover:text-gray-700">
                EcoSage
              </p>
            </Link>

            <div className="md:hidden">
              <button
                type="button"
                className="hs-collapse-toggle inline-flex items-center justify-center gap-x-2 rounded-lg p-2 text-gray-800 disabled:pointer-events-none disabled:opacity-50"
                onClick={() => setIsOpen(!isOpen)}
                aria-controls="navbar-with-collapse"
                aria-label="Toggle navigation"
              >
                {!isOpen ? (
                  <svg
                    className="size-5 shrink-0"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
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
                ) : (
                  <svg
                    className="size-5 shrink-0"
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
          <div
            id="navbar-with-collapse"
            className="hidden grow basis-full overflow-hidden transition-all duration-[0.1ms] md:block"
          >
            <div className="mt-0 flex flex-row items-center justify-end gap-5 ps-5 text-right 2xl:text-base">
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-700"
                href="/why-go-green"
              >
                Why Go Green?
              </Link>
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-700"
                href="/savings-and-rebates"
              >
                Savings and Rebates
              </Link>
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-800"
                href="/clean-energy-programs"
              >
                Clean Energy Programs
              </Link>
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-800"
                href="/news"
              >
                News
              </Link>
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-800"
                href="/carbon-footprint-calculator"
              >
                Carbon Footprint Calculator
              </Link>
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-800"
                href="/contact"
              >
                Contact
              </Link>
            </div>
          </div>
        </nav>
      </header>

      {isOpen ? (
        <div className="fixed left-0 top-0 z-30 h-screen w-screen backdrop-blur" />
      ) : null}

      <Dialog
        className="absolute top-18 z-[45] mx-[5%] w-[90%] rounded-lg border-4 border-racing-green-900 bg-black"
        open={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <Dialog.Panel className="flex w-full flex-1 flex-col items-center text-sm font-semibold uppercase">
          <Link
            href="/why-go-green"
            className="w-full grow border-b-2 border-racing-green-900 py-3 text-center text-white outline-none hover:text-racing-green-200"
          >
            Why Go Green?
          </Link>
          <Link
            href="/savings-and-rebates"
            className="w-full grow border-b-2 border-racing-green-900 py-3 text-center text-white outline-none hover:text-racing-green-200"
          >
            Savings and Rebates
          </Link>
          <Link
            href="/clean-energy-programs"
            className="w-full grow border-b-2 border-racing-green-900 py-3 text-center text-white outline-none hover:text-racing-green-200"
          >
            Clean Energy Programs
          </Link>
          <Link
            href="/carbon-footprint-calculator"
            className="w-full grow py-3 text-center text-white outline-none hover:text-racing-green-200"
          >
            Carbon Footprint Calculator
          </Link>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
}
