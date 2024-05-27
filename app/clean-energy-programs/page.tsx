"use client";

import Image from "next/image";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { NoImgSection } from "@/app/components/Section";
import Separator from "@/app/components/Separator";
import Timeline, { getCurrentYear } from "@/app/components/Timeline";
import PlantInJar from "@/public/images/clean-energy-programs/plant-in-jar.jpg";

export default function CleanEnergyPrograms() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Navbar />

      <div className="relative">
        <div className="absolute -z-10 size-full">
          <Image
            src={PlantInJar}
            alt="Plant in a Jar"
            className="size-full object-cover opacity-70"
            priority
          />
        </div>
        <div className="absolute bottom-0 z-20 flex h-4 w-full justify-center overflow-hidden text-[#eceee4]"></div>
        <div className="h-8" />
        <div className="w-full pb-20 pt-16 sm:pb-24 sm:pt-20">
          <div className="prose-md prose mx-auto text-center">
            <h1 className="mb-5 text-4xl font-bold text-racing-green-900 sm:text-5xl">
              Clean Energy Programs
            </h1>
            <p className="mb-1 text-lg font-semibold text-racing-green-900 sm:text-xl">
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
        <Separator className="fill-racing-green-900" />

        <NoImgSection
          title="Timeline"
          headline="A history of clean energy programs"
          description={
            <Timeline
              events={[
                {
                  year: 1978,
                  description:
                    "Public Utilities Regulatory Policies Act (PURPA) encourages the development of renewable energy and co-generation facilities by requiring utilities to purchase electricity from qualifying facilities at a fair price.",
                },
                {
                  year: 1992,
                  description:
                    "The Energy Policy Act (EPAct) of 1992 introduces tax incentives for renewable energy production, research, and development, aiming to promote the use of clean energy sources.",
                },
                {
                  year: 2005,
                  description:
                    "The Energy Policy Act (EPAct) of 2005 expands renewable energy tax credits, establishes a Renewable Fuel Standard, and promotes energy efficiency measures to reduce reliance on fossil fuels.",
                },
                {
                  year: 2009,
                  description:
                    "The American Recovery and Reinvestment Act (ARRA) allocates funding for clean energy projects, including renewable energy generation, energy efficiency upgrades, and research and development initiatives.",
                },
                {
                  year: 2015,
                  description:
                    "The Clean Power Plan sets carbon pollution standards for existing power plants, aiming to reduce greenhouse gas emissions from the power sector and promote the transition to clean energy sources.",
                },
                {
                  year: 2016,
                  description:
                    "The Paris Agreement is an international treaty aiming to limit global warming to well below 2 degrees Celsius, with efforts to pursue efforts to limit the temperature increase to 1.5 degrees Celsius, largely through clean energy transitions.",
                },
                {
                  year: 2020,
                  description:
                    "The Green New Deal proposes ambitious goals for transitioning the United States to 100% clean, renewable, and zero-emission energy sources, while also addressing economic inequality and creating green jobs.",
                },
                {
                  year: getCurrentYear(),
                  description: "Will you be part of the solution?",
                },
              ]}
            />
          }
          id="timeline"
          url="/clean-energy-programs#timeline"
        />
      </div>

      <Footer />
    </main>
  );
}
