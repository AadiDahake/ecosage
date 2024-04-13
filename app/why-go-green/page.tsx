"use client";

import Image from "next/image";
import { Fragment } from "react";
import { Tab } from "@headlessui/react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import { ImgSection, NoImgSection, TabImgSection } from "@/app/components/Section";

import Placeholder from "@/public/placeholder.jpg";
import Placeholder2 from "@/public/globe.jpg";
import Placeholder3 from "@/public/plant-money.png";

export default function WhyGoGreen() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <div className="relative">
        <div className="absolute w-full h-full -z-10">
          <Image
            src={Placeholder}
            alt="Placeholder"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute bottom-2 z-[100] h-4 w-full text-[#eceee4]">
          <Separator fill={true} fillColor={"text-[#eceee4]"} />
        </div>
        <div className="h-8" />
        <div className="w-full pt-16 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-lg space-y-6 text-center sm:space-y-8 prose prose-md">
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Why Go Green?
            </h1>
            <p className="text-lg text-white sm:text-xl">
              Preserve the planet for future generations.
            </p>
          </div>
        </div>
      </div>

      {/* <div>
        <div>
          <div className="relative h-72 overflow-hidden rounded-t-md border-3 border-indigo-500 sm:h-80">
            <div className="absolute flex h-full transition-[left] duration-300 ease-in-out">
              <a className="group relative block h-full w-full overflow-hidden rounded-t border-3 border-indigo-800 [&amp;>img]:h-full [&amp;>img]:w-full [&amp;>img]:object-cover [&amp;>img]:object-bottom">
                <img src="/_nuxt/mars-walk.530c3b06.webp" alt="A tourist taking a walk along the martian landscape" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-b from-indigo-800/0 via-indigo-800/0 to-indigo-800 p-4">
                    <h1 className="text-xl font-medium sm:text-2xl">
                      Walk through crimson canyons.
                    </h1>
                  </div>
              </a>
              <a className="group relative block h-full w-full overflow-hidden rounded-t border-3 border-indigo-800 [&amp;>img]:h-full [&amp;>img]:w-full [&amp;>img]:object-cover [&amp;>img]:object-bottom">
                <img src="/_nuxt/crater.d3552b1d.webp" alt="A martin crater" />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-b from-indigo-800/0 via-indigo-800/0 to-indigo-800 p-4">
                  <h1 className="text-xl font-medium sm:text-2xl">See craters painted by nature.</h1>
                </div>
              </a>
              <a className="group relative block h-full w-full overflow-hidden rounded-t border-3 border-indigo-800 [&amp;>img]:h-full [&amp;>img]:w-full [&amp;>img]:object-cover [&amp;>img]:object-bottom">
                <img src="/_nuxt/from-space.49c7f063.webp" alt="Mars, from space" />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-b from-indigo-800/0 via-indigo-800/0 to-indigo-800 p-4">
                    <h1 className="text-xl font-medium sm:text-2xl"> Explore all Mars has to offer.</h1>
                  </div>
              </a>
            </div>
          </div>
          <div role="tablist" aria-orientation="horizontal" className="flex justify-between overflow-hidden rounded-b-md">
            <button id="headlessui-tabs-tab-2" role="tab" type="button" aria-selected="false" tabIndex={-1} data-headlessui-state="" className="group flex flex-1 flex-col items-center bg-gradient-to-b from-indigo-950/0 to-indigo-900/50 focus:outline-none ui-selected:to-indigo-900/75">
              <div className="flex grow items-center px-1 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider sm:text-sm text-zinc-400 group-hover:text-zinc-300">Charm </p>
              </div>
              <div className="h-[3px] w-full shrink-0 bg-indigo-800 group-hover:bg-indigo-700">
                <div className="h-full w-0 bg-indigo-400">
                </div>
              </div>
            </button>
            <button id="headlessui-tabs-tab-3" role="tab" type="button" aria-selected="true" tabIndex={0} data-headlessui-state="selected" className="group flex flex-1 flex-col items-center bg-gradient-to-b from-indigo-950/0 to-indigo-900/50 focus:outline-none ui-selected:to-indigo-900/75">
              <div className="flex grow items-center px-1 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider sm:text-sm text-zinc-200">Beauty</p>
              </div>
              <div className="h-[3px] w-full shrink-0 bg-indigo-600">
                <div className="h-full w-0 bg-indigo-400 animate-[grow_5s_linear_forwards]">
                </div>
              </div>
            </button>
            <button id="headlessui-tabs-tab-4" role="tab" type="button" aria-selected="false" tabIndex={-1} data-headlessui-state="" className="group flex flex-1 flex-col items-center bg-gradient-to-b from-indigo-950/0 to-indigo-900/50 focus:outline-none ui-selected:to-indigo-900/75">
              <div className="flex grow items-center px-1 py-2">
                <p className="text-xs font-semibold uppercase tracking-wider sm:text-sm text-zinc-400 group-hover:text-zinc-300">Wonder</p>
              </div>
              <div className="h-[3px] w-full shrink-0 bg-indigo-800 group-hover:bg-indigo-700">
                <div className="h-full w-0 bg-indigo-400"></div>
              </div>
            </button>
          </div>
        </div>
      </div> */}

      <ImgSection
        title="Going Green?"
        headline="What is Going Green?"
        description={`"Going green" refers to the adoption of practices, lifestyle changes, and technology aimed at reducing environmental impact and promoting sustainability. With growing concerns regarding climate change and greenhouse gas emissions, this concept has gained traction in recent years as individuals and organizations seek to minimize their carbon footprint and protect the planet. Energy production is a major part of this movement, considering that 35% of global emissions stem from the energy industry, making this sector the largest contributor to global greenhouse gas emissions.`}
        image={Placeholder}
        id="going-green"
        url="/why-go-green#going-green"
      />
      <TabImgSection
        title="Renewable Energy"
        headline="Renewable Energy Options"
        description=" asd fa  ads f"
        images={[ Placeholder, Placeholder2, Placeholder3 ]}
        imageAlts={[ "Image 1", "Image 2", "Ima1ge 3" ]}
      />
      <NoImgSection title="If W" headline="" description="" />
      <NoImgSection
        title="The Future"
        headline="Temperatures Will Rise"
        description="Without significant measures to decrease emissions, the global temperature is projected to increase by 2.5°C to 4.5°C (4.5°F to 8°F) by 2100, according to recent estimations from NASA, a leading authority on technological advancement. This statement underscores the crossroad at which humanity stands: persist in our existing practices and irrevocably damage the planet or make necessary changes to safeguard the well-being of future generations. The urgency of this choice cannot be overstated; it is a call to action that demands immediate and sustained efforts to transition towards sustainable energy solutions and reduce our carbon footprint. Failure to act will not only exacerbate extreme weather conditions but also threaten food security, water resources, and global health, leading to unprecedented ecological and economic challenges."
      />

      <Footer />
    </main>
  );
}
