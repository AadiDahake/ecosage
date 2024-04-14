"use client";

import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "@/app/components/Separator";
import Timeline, { getCurrentYear } from "@/app/components/Timeline";
import { NoImgSection } from "@/app/components/Section";

import PlantInJar from "@/public/clean-energy-programs/plant-in-jar.jpg";

export default function SavingsAndRebates() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <div className="relative">
        <div className="absolute w-full h-full -z-10">
          <Image
            src={PlantInJar}
            alt="Plant in a Jar"
            className="w-full h-full object-cover opacity-70"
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
          <div className="mx-auto text-center prose prose-md">
            <h1 className="mb-5 text-4xl font-bold text-racing-green-900 sm:text-5xl">
              Clean Energy Programs
            </h1>
            <p className="mb-1 font-semibold text-lg text-racing-green-900 sm:text-xl">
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
          title="Timeline"
          headline="A history of clean energy programs"
          description={
            <Timeline events={[
              {year: 1978, description: "Public Utilities Regulatory Policies Act (PURPA) encourages the development of renewable energy and co-generation facilities by requiring utilities to purchase electricity from qualifying facilities at a fair price."},
              {year: 1992, description: "The Energy Policy Act (EPAct) of 1992 introduces tax incentives for renewable energy production, research, and development, aiming to promote the use of clean energy sources."},
              {year: 2005, description: "The Energy Policy Act (EPAct) of 2005 expands renewable energy tax credits, establishes a Renewable Fuel Standard, and promotes energy efficiency measures to reduce reliance on fossil fuels."},
              {year: 2009, description: "The American Recovery and Reinvestment Act (ARRA) allocates funding for clean energy projects, including renewable energy generation, energy efficiency upgrades, and research and development initiatives."},
              {year: 2015, description: "The Clean Power Plan sets carbon pollution standards for existing power plants, aiming to reduce greenhouse gas emissions from the power sector and promote the transition to clean energy sources."},
              {year: 2016, description: "The Paris Agreement is an international treaty aiming to limit global warming to well below 2 degrees Celsius, with efforts to pursue efforts to limit the temperature increase to 1.5 degrees Celsius, largely through clean energy transitions."},
              {year: 2020, description: "The Green New Deal proposes ambitious goals for transitioning the United States to 100% clean, renewable, and zero-emission energy sources, while also addressing economic inequality and creating green jobs."},
              {year: getCurrentYear(), description: "Will you be part of the solution?"}
            ]} />
            // <div className="mx-auto">
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           1978
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 1978} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         Public Utilities Regulatory Policies Act (PURPA) encourages
            //         the development of renewable energy and co-generation
            //         facilities by requiring utilities to purchase electricity
            //         from qualifying facilities at a fair price.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           1992
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 1992} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         The Energy Policy Act (EPAct) of 1992 introduces tax
            //         incentives for renewable energy production, research, and
            //         development, aiming to promote the use of clean energy
            //         sources.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           2005
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 2005} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         The Energy Policy Act (EPAct) of 2005 expands renewable
            //         energy tax credits, establishes a Renewable Fuel Standard,
            //         and promotes energy efficiency measures to reduce reliance
            //         on fossil fuels.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           2009
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 2009} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         The American Recovery and Reinvestment Act (ARRA) allocates
            //         funding for clean energy projects, including renewable
            //         energy generation, energy efficiency upgrades, and research
            //         and development initiatives.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           2015
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 2015} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         The Clean Power Plan sets carbon pollution standards for
            //         existing power plants, aiming to reduce greenhouse gas
            //         emissions from the power sector and promote the transition
            //         to clean energy sources.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           2016
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 2016} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         The Paris Agreement is an international treaty aiming to
            //         limit global warming to well below 2 degrees Celsius, with
            //         efforts to pursue efforts to limit the temperature increase
            //         to 1.5 degrees Celsius, largely through clean energy
            //         transitions.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative last:after:hidden after:absolute after:top-5 after:-bottom-2 after:start-3.5 after:w-[2px] after:-translate-x-[0.5px] after:bg-white">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           2020
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           {2024 - 2020} years ago
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         The Green New Deal proposes ambitious goals for
            //         transitioning the United States to 100% clean, renewable,
            //         and zero-emission energy sources, while also addressing
            //         economic inequality and creating green jobs.
            //       </p>
            //     </div>
            //   </div>
            //   <div className="flex gap-x-3">
            //     <div className="top-5 relative">
            //       <div className="relative z-10 size-7 flex justify-center items-center">
            //         <div className="size-4 rounded-full bg-white" />
            //       </div>
            //     </div>
            //     <div className="pb-8">
            //       <div className="flex items-center">
            //         <h1 className="my-0 flex font-semibold text-racing-green-800">
            //           2024
            //         </h1>
            //         <p className="text-zinc-500 px-2">•</p>
            //         <h3 className="my-0 flex font-semibold text-racing-green-800">
            //           Now
            //         </h3>
            //       </div>

            //       <p className="mt-1 text-sm text-racing-green-950">
            //         Will you be part of the solution?
            //       </p>
            //     </div>
            //   </div>
            // </div>
          }
          id="timeline"
          url="/clean-energy-programs#timeline"
        />
      </div>

      <Footer />
    </main>
  );
}
