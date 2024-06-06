"use client";

import { IconCaretUpFilled } from "@tabler/icons-react";
import Image from "next/image";
import Link from "next/link";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import {
  ImgSection,
  NoImgSection,
  TabImgSection,
} from "@/app/components/Section";
import Separator from "@/app/components/Separator";
import Greenery from "@/public/images/why-go-green/greenery.avif";
import HydroelectricDam from "@/public/images/why-go-green/hydroelectric-dam.avif";
import SolarPanels from "@/public/images/why-go-green/solar-panels.avif";
import TreesInForest from "@/public/images/why-go-green/trees-in-forest.png";
import WindTurbines from "@/public/images/why-go-green/wind-turbines.avif";

export default function WhyGoGreen() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Navbar />

      <div className="relative">
        <div className="absolute -z-10 size-full">
          <Image
            src={Greenery}
            alt="Greenery"
            className="size-full object-cover"
            priority
          />
        </div>
        <div className="absolute bottom-0 z-20 flex h-4 w-full justify-center overflow-hidden text-[#eceee4]"></div>
        <div className="h-8" />
        <div className="w-full pb-20 pt-16 sm:pb-24 sm:pt-20">
          <div className="prose prose-base mx-auto max-w-lg text-center">
            <h1 className="mb-5 text-4xl font-bold text-racing-green-800 sm:text-5xl">
              Why Go Green?
            </h1>
            <p className="mt-1 text-lg font-semibold text-racing-green-800 sm:text-xl">
              Preserve the planet for future generations.
            </p>
          </div>
        </div>
      </div>

      <ImgSection
        title="Going Green?"
        headline="What is Going Green?"
        description={`"Going green" refers to the adoption of practices, lifestyle changes, and technology aimed at reducing environmental impact and promoting sustainability. With growing concerns regarding climate change and greenhouse gas emissions, this concept has gained traction in recent years as individuals and organizations seek to minimize their carbon footprint and protect the planet. Energy production is a major part of this movement, considering that 35% of global emissions stem from the energy industry, making this sector the largest contributor to global greenhouse gas emissions.`}
        image={TreesInForest}
        id="going-green"
        url="/why-go-green#going-green"
      />
      <Separator className="fill-racing-green-900" />
      <TabImgSection
        title="Renewable Energy"
        headline="Renewable Energy Options"
        description="Renewable energy is energy derived from natural sources that are replenished at a higher rate than they are consumed. Common sources of renewable energy include solar energy, wind energy, geothermal energy, hydropower, and bioenergy. While many of these renewable energy sources are infeasible for use in residential settings, solar energy is one of the most accessible and cost-effective options for homeowners. Solar panels can be installed on rooftops to harness sunlight and convert it into electricity, reducing reliance on traditional energy sources and lowering utility bills. By investing in renewable energy, individuals can reduce their carbon footprint and contribute to a more sustainable future."
        images={[SolarPanels, WindTurbines, HydroelectricDam]}
        imageAlts={["Solar", "Wind", "Hydro"]}
        direction="right"
        id="renewable-energy"
        url="/why-go-green#renewable-energy"
      />
      <Separator className="fill-racing-green-900" />

      <div className="pb-5">
        <div className="flex flex-col justify-center px-[8%]" id="the-future">
          <div className="mx-auto text-center">
            <Link
              href="/why-go-green#the-future"
              className="font-bold uppercase text-racing-green-700"
            >
              The Future
            </Link>
            <h3 className="pb-3 pt-2 text-3xl font-bold text-black">
              Temperatures Will Rise
            </h3>
          </div>
          <div className="mx-auto mb-6 mt-2 text-center transition delay-75 duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-105">
            <p className="mb-1 text-lg font-medium">
              Global Temperature Projection
            </p>
            <div className="relative h-6 w-[45vw] rounded-full bg-gray-200">
              <div className="h-6 w-[56%] rounded-full bg-green-600"></div>
              <div className="absolute right-[44%] flex text-left">
                <span>2024: 2.5° C</span>
                <IconCaretUpFilled />
              </div>
              <div className="absolute right-0 flex text-left">
                <span>2100: 4.5° C</span>
                <IconCaretUpFilled />
              </div>
            </div>
          </div>
          <p className="prose mx-auto max-w-[60%] text-center text-black">
            Without significant measures to decrease emissions, the global
            temperature is projected to increase by 2.5°C to 4.5°C (4.5°F to
            8°F) by 2100, according to recent estimations from NASA, a leading
            authority on technological advancement. This statement underscores
            the crossroad at which humanity stands: persist in our existing
            practices and irrevocably damage the planet or make necessary
            changes to safeguard the well-being of future generations. The
            urgency of this choice cannot be overstated; it is a call to action
            that demands immediate and sustained efforts to transition towards
            sustainable energy solutions and reduce our carbon footprint.
            Failure to act will not only exacerbate extreme weather conditions
            but also threaten food security, water resources, and global health,
            leading to unprecedented ecological and economic challenges.
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
