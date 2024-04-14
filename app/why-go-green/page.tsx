"use client";

import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "@/app/components/Separator";
import {
  ImgSection,
  NoImgSection,
  TabImgSection,
} from "@/app/components/Section";

import Greenery from "@/public/why-go-green-images/greenery.avif";
import TreesInForest from "@/public/why-go-green-images/trees-in-forest.png";

import SolarPanels from "@/public/why-go-green-images/solar-panels.avif";
import WindTurbines from "@/public/why-go-green-images/wind-turbines.avif";
import HydroelectricDam from "@/public/why-go-green-images/hydroelectric-dam.avif";

export default function WhyGoGreen() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <div className="relative">
        <div className="absolute w-full h-full -z-10">
          <Image
            src={Greenery}
            alt="Placeholder"
            className="w-full h-full object-cover"
            priority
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
          <div className="mx-auto max-w-lg text-center prose prose-md">
            <h1 className="mb-5 text-4xl font-bold text-racing-green-800 sm:text-5xl">
              Why Go Green?
            </h1>
            <p className="mt-1 font-semibold text-lg text-racing-green-800 sm:text-xl">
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
      <div className="mx-auto pb-5">
        <NoImgSection
          title="The Future"
          headline="Temperatures Will Rise"
          description="Without significant measures to decrease emissions, the global temperature is projected to increase by 2.5°C to 4.5°C (4.5°F to 8°F) by 2100, according to recent estimations from NASA, a leading authority on technological advancement. This statement underscores the crossroad at which humanity stands: persist in our existing practices and irrevocably damage the planet or make necessary changes to safeguard the well-being of future generations. The urgency of this choice cannot be overstated; it is a call to action that demands immediate and sustained efforts to transition towards sustainable energy solutions and reduce our carbon footprint. Failure to act will not only exacerbate extreme weather conditions but also threaten food security, water resources, and global health, leading to unprecedented ecological and economic challenges."
          id="the-future"
          url="/why-go-green#the-future"
        />
      </div>

      <Footer />
    </main>
  );
}
