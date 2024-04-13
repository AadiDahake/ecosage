"use client";

import { useState } from "react";
import { Dialog } from "@headlessui/react";

export default function Navbar() {
  let [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <header className="backdrop-blur flex flex-wrap sm:justify-start sm:flex-nowrap w-full text-sm py-4 z-50 fixed top-0">
        <nav
          className="max-w-[85rem] w-[90%] px-[5%] mx-auto sm:flex sm:items-center sm:justify-between"
          aria-label="Global"
        >
          <div className="flex items-center justify-between">
            <a
              className="flex-none text-2xl font-semibold text-neutral-800 hover:text-gray-500"
              href="/"
            >
              Home
            </a>
            <div className="sm:hidden">
              <button
                type="button"
                className="hs-collapse-toggle p-2 inline-flex justify-center items-center gap-x-2 rounded-lg border text-gray-800 shadow-sm disabled:opacity-50 disabled:pointer-events-none"
                onClick={() => setIsOpen(!isOpen)}
                aria-controls="navbar-with-collapse"
                aria-label="Toggle navigation"
              >
                {!isOpen ? (
                  <svg
                    className="flex-shrink-0 size-4"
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
                    className="flex-shrink-0 size-4"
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
            <div className="flex flex-col gap-5 mt-5 sm:flex-row sm:items-center sm:justify-end sm:mt-0 sm:ps-5 text-md">
              <a
                className="font-medium text-neutral-700 hover:text-gray-500"
                href="/why-go-green"
              >
                Why Go Green?
              </a>
              <a
                className="font-medium text-neutral-700 hover:text-gray-500"
                href="/savings-and-rebates"
              >
                Savings and Rebates
              </a>
              <a
                className="font-medium text-neutral-700 hover:text-gray-500"
                href="/reduce-your-impact"
              >
                Reduce Your Impact
              </a>
              <a
                className="font-medium text-neutral-700 hover:text-gray-500"
                href="/clean-energy-programs"
              >
                Clean Energy Programs
              </a>
            </div>
          </div>
        </nav>
      </header>

      {isOpen ? (
        <div className="fixed top-0 left-0 w-screen h-screen backdrop-blur z-[10]" />
      ) : null}

      <Dialog
        className="absolute top-16 z-[45] bg-black mx-6 p-6 rounded-xl"
        open={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <Dialog.Panel>
          <Dialog.Description>
            This will permanently deactivate your account
          </Dialog.Description>

          <p>
            Are you sure you want to deactivate your account? All of your data
            will be permanently removed. This action cannot be undone.
          </p>

          <button onClick={() => setIsOpen(false)}>Deactivate</button>
          <button onClick={() => setIsOpen(false)}>Cancel</button>
        </Dialog.Panel>
      </Dialog>
    </div>
  );
}
