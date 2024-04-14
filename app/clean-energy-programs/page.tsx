"use client";

import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import {
  ImgSection,
  NoImgSection,
  TabImgSection,
} from "@/app/components/Section";

import Money from "@/public/savings-and-rebates-images/money.avif";

import Solar from "@/public/why-go-green-images/solar.avif";
import Wind from "@/public/why-go-green-images/wind-turbines.avif";
import Hydroelectric from "@/public/why-go-green-images/hydroelectric-dam.avif";

export default function SavingsAndRebates() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <div className="relative">
        <div className="absolute w-full h-full -z-10">
          <Image
            src={Money}
            alt="Money"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex justify-center absolute bottom-0 z-[20] h-4 w-full overflow-hidden text-[#eceee4]">
          <Separator
            fill={true}
            fillColor={"text-green-white-200"}
            className="min-w-[1412px] w-full"
          />
        </div>
        <div className="h-8" />
        <div className="w-full pt-16 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto text-center prose prose-md">
            <h1 className="mb-6 text-4xl font-bold text-white sm:text-5xl">
              Clean Energy Programs
            </h1>
            <p className="mb-1 text-lg text-white sm:text-xl">
              View the history and evolution of clean energy programs
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col items-center gap-12 py-12">
        <NoImgSection
          title="The Past"
          headline="A Brief History of Clean Energy Programs"
          description="Over the past few decades, numerous clean energy programs have been created to address the challenges of climate change, promote renewable energy, and reduce reliance on fossil fuels. These programs, ranging from tax incentives to proposals like the Green New Deal, demonstrate the continuity in the efforts to transition towards a sustainable energy future while addressing environmental concerns and economic opportunities."
          id="the-past"
          url="/clean-energy-programs#the-past"
        />
        <Separator />
        <NoImgSection
          title="Clean Energy"
          headline="A history of clean energy programs"
          description={
            <div className="mx-auto">
              <div className="ps-2 my-2 first:mt-0">
                <h3 className="text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  2023
                </h3>
              </div>
              <div className="flex gap-x-3">
                <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-gray-700">
                  <div className="relative z-10 size-7 flex justify-center items-center">
                    <div className="size-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                  </div>
                </div>
                <div className="grow pt-0.5 pb-8">
                  <h3 className="flex font-semibold text-gray-800 dark:text-white">
                    <svg
                      className="flex-shrink-0 size-4 mt-1"
                      xmlns="http://www.w3.org/2000/svg"
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" x2="8" y1="13" y2="13"></line>
                      <line x1="16" x2="8" y1="17" y2="17"></line>
                      <line x1="10" x2="8" y1="9" y2="9"></line>
                    </svg>
                    Created "Preline in React" task
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Find more detailed insctructions here.
                  </p>
                </div>
              </div>
              <div className="flex gap-x-3">
                <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-gray-700">
                  <div className="relative z-10 size-7 flex justify-center items-center">
                    <div className="size-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                  </div>
                </div>
                <div className="grow pt-0.5 pb-8">
                  <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                    Release v5.2.0 quick bug fix 🐞
                  </h3>
                </div>
              </div>
              <div className="flex gap-x-3">
                <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-gray-700">
                  <div className="relative z-10 size-7 flex justify-center items-center">
                    <div className="size-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                  </div>
                </div>
                <div className="grow pt-0.5 pb-8">
                  <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                    Marked "Install Charts" completed
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Finally! You can check it out here.
                  </p>
                </div>
              </div>
              <div className="ps-2 my-2 first:mt-0">
                <h3 className="text-xs font-medium uppercase text-gray-500 dark:text-gray-400">
                  31 Jul, 2023
                </h3>
              </div>
              <div className="flex gap-x-3">
                <div className="relative last:after:hidden after:absolute after:top-7 after:bottom-0 after:start-3.5 after:w-px after:-translate-x-[0.5px] after:bg-gray-200 dark:after:bg-gray-700">
                  <div className="relative z-10 size-7 flex justify-center items-center">
                    <div className="size-2 rounded-full bg-gray-400 dark:bg-gray-600"></div>
                  </div>
                </div>

                <div className="grow pt-0.5 pb-8">
                  <h3 className="flex gap-x-1.5 font-semibold text-gray-800 dark:text-white">
                    Take a break ⛳️
                  </h3>
                  <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">
                    Just chill for now... 😉
                  </p>
                </div>
              </div>
            </div>
          }
          id="going-green"
          url="/why-go-green#going-green"
        />
      </div>

      <Footer />
    </main>
  );
}
