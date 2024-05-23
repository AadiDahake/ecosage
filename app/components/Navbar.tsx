"use client";

import { useState, useEffect, useRef } from "react";
import { Dialog } from "@headlessui/react";
import Link from "next/link";
import Image from "next/image";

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
        navRef.current.classList.add("bg-green-white-200");
      } else {
        navRef.current.classList.remove("bg-green-white-200");
      }
    }

    window.addEventListener("resize", closeDialogOnLargeScreen);
    window.addEventListener("scroll", changeNavBackgroundOnScroll);

    return () => {
      window.removeEventListener("resize", closeDialogOnLargeScreen);
      window.removeEventListener("scroll", changeNavBackgroundOnScroll);
    };
  }, [navRef]);

  return (
    <div>
      <header ref={navRef} className="bg-opacity-50 backdrop-blur-xl flex flex-wrap sm:justify-start sm:flex-nowrap w-full text-sm py-4 z-50 fixed top-0">
        <nav
          className="w-[94%] px-[3%] mx-auto sm:flex sm:items-center sm:justify-between"
          aria-label="Global"
        >
          <div className="flex items-center justify-between">
            <Link href="/" className="w-9 h-9">
              <Image className="w-9 h-9 pr-1" src={Logo} alt="Website Logo" />
            </Link>
            <Link href="/">
              <p className="flex-none text-2xl font-semibold text-gray-900 hover:text-gray-700">
                EcoSage
              </p>
            </Link>

            <div className="sm:hidden">
              <button
                type="button"
                className="hs-collapse-toggle p-2 inline-flex justify-center items-center gap-x-2 rounded-lg text-gray-800 disabled:opacity-50 disabled:pointer-events-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-controls="navbar-with-collapse"
                aria-label="Toggle navigation"
              >
                {!isOpen ? (
                  <svg
                    className="flex-shrink-0 size-5"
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
                    className="flex-shrink-0 size-5"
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
            className="hidden transition-all duration-[0.1ms] overflow-hidden basis-full grow sm:block"
          >
            <div className="flex flex-row gap-5 mt-0 items-center justify-end ps-5 2xl:text-base text-right">
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-800"
                href="/why-go-green"
              >
                Why Go Green?
              </Link>
              <Link
                className="font-medium text-neutral-800 hover:text-racing-green-800"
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
        <div className="fixed top-0 left-0 w-screen h-screen backdrop-blur z-[30]" />
      ) : null}

      <Dialog
        className="w-[90%] mx-[5%] absolute top-18 z-[45] bg-black rounded-lg border-4 border-racing-green-900"
        open={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <Dialog.Panel className="text-sm flex flex-col flex-1 w-full items-center uppercase font-semibold">
          <Link
            href="/why-go-green"
            className="text-white hover:text-racing-green-200 border-b-2 w-full grow text-center py-3 border-racing-green-900 outline-none"
          >
            Why Go Green?
          </Link>
          <Link
            href="/savings-and-rebates"
            className="text-white hover:text-racing-green-200 border-b-2 w-full grow text-center py-3 border-racing-green-900 outline-none"
          >
            Savings and Rebates
          </Link>
          <Link
            href="/clean-energy-programs"
            className="text-white hover:text-racing-green-200 border-b-2 w-full grow text-center py-3 border-racing-green-900 outline-none"
          >
            Clean Energy Programs
          </Link>
          <Link
            href="/carbon-footprint-calculator"
            className="text-white hover:text-racing-green-200 w-full grow text-center py-3 outline-none"
          >
            Carbon Footprint Calculator
          </Link>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
}
