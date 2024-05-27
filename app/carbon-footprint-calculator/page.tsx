"use client";

import { useState } from "react";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";

export default function CarbonFootprintCalculator() {
  const [showModal, setShowModal] = useState(true);

  return (
    <main className="flex min-h-screen w-full flex-col">
      <Navbar />

      {showModal ? (
        <div
          id="default-modal"
          tabIndex={-1}
          aria-hidden="true"
          className="fixed inset-x-0 top-0 z-50 flex h-[calc(100%-1rem)] max-h-full w-full items-center justify-center overflow-y-auto overflow-x-hidden backdrop-blur md:inset-0"
        >
          <div className="relative max-h-full w-full max-w-2xl p-4">
            <div className="relative rounded-lg bg-green-white-200 shadow">
              <div className="flex items-center justify-between rounded-t border-b p-4 md:p-5">
                <h3 className="text-xl font-semibold text-gray-900">Note</h3>
                <button
                  type="button"
                  className="ms-auto inline-flex size-8 items-center justify-center rounded-lg bg-transparent text-sm text-gray-400 hover:bg-gray-200 hover:text-gray-900"
                  data-modal-hide="default-modal"
                  onClick={() => setShowModal(false)}
                >
                  <svg
                    className="size-3"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 14 14"
                  >
                    <path
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"
                    />
                  </svg>
                  <span className="sr-only">Close modal</span>
                </button>
              </div>
              <div className="space-y-4 p-4 md:p-5">
                <p className="text-base leading-relaxed text-gray-800">
                  This carbon footprint calculator is powered by a 3rd-party
                  application.
                </p>
                <p className="text-base leading-relaxed text-gray-800">
                  URL:{" "}
                  <a
                    className="text-blue-600 hover:underline"
                    href="https://www.footprintcalculator.org/home/en"
                  >
                    https://www.footprintcalculator.org/home/en
                  </a>
                  .
                </p>
              </div>
              <div className="flex items-center rounded-b border-t border-gray-200 p-4 md:p-5">
                <button
                  data-modal-hide="default-modal"
                  type="button"
                  className="rounded-lg bg-racing-green-900 px-5 py-2.5 text-center text-sm font-medium text-white focus:outline-none focus:ring-racing-green-900"
                  onClick={() => setShowModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <table
        style={{ overflow: "hidden" }}
        border={0}
        cellSpacing={0}
        cellPadding={0}
        id="hold_my_iframe"
      >
        <iframe
          scrolling="no"
          style={{
            width: "99.2vw",
            height: "97.5vh",
            paddingTop: "4.2rem",
            overflow: "hidden",
          }}
          src="https://www.footprintcalculator.org/home/en"
          frameBorder="0"
        ></iframe>
      </table>
      <Footer />
    </main>
  );
}
