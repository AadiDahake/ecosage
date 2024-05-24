"use client";

import Image from "next/image";
import { useState } from "react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import {
  ImgSection,
  NoImgSection,
  TabImgSection,
} from "@/app/components/Section";

export default function CarbonFootprintCalculator() {
  const [showModal, setShowModal] = useState(true);

  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      {showModal ? (
        <div
          id="default-modal"
          tabIndex={-1}
          aria-hidden="true"
          className="backdrop-blur overflow-y-auto overflow-x-hidden fixed top-0 right-0 left-0 z-50 flex justify-center items-center w-full md:inset-0 h-[calc(100%-1rem)] max-h-full"
        >
          <div className="relative p-4 w-full max-w-2xl max-h-full">
            <div className="relative bg-green-white-200 rounded-lg shadow">
              <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t">
                <h3 className="text-xl font-semibold text-gray-900">
                  Note
                </h3>
                <button
                  type="button"
                  className="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center"
                  data-modal-hide="default-modal"
                  onClick={() => setShowModal(false)}
                >
                  <svg
                    className="w-3 h-3"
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
              <div className="p-4 md:p-5 space-y-4">
                <p className="text-base leading-relaxed text-gray-800">
                  This carbon footprint calculator is powered by a 3rd-party
                  application.
                </p>
                <p className="text-base leading-relaxed text-gray-800">
                  URL: <a className="text-blue-600 hover:underline" href="https://www.footprintcalculator.org/home/en">https://www.footprintcalculator.org/home/en</a>.
                </p>
              </div>
              <div className="flex items-center p-4 md:p-5 border-t border-gray-200 rounded-b">
                <button
                  data-modal-hide="default-modal"
                  type="button"
                  className="text-white bg-racing-green-900 focus:outline-none focus:ring-racing-green-900 font-medium rounded-lg text-sm px-5 py-2.5 text-center"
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
