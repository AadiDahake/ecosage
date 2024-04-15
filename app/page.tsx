"use client";

import Link from "next/link";
import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "@/app/components/Separator";
import { ImgSection } from "@/app/components/Section";

import HomePageBackground from "@/public/home-images/home-page-background.png";
import ChargedPluggedIntoGlobe from "@/public/home-images/charger-plugged-into-globe.jpg";
import PlantsBehindCoinStacks from "@/public/home-images/plants-behind-coin-stacks.png";
import GlobeHands from "@/public/home-images/globe-hands.png";
import PlantInJar from "@/public/home-images/plant-in-money.jpg";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <div className="flex flex-col min-h-screen w-full">
        <Navbar />
        <div className="relative flex justify-end grow w-full">
          <div className="hidden md:block text-racing-green-900 mx-auto w-[95%] pl-[5%] pt-20 text-left mt-12 z-[10] absolute left-0">
            <h1 className="text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold">
              Transition <br /> to Green Energy
            </h1>
            <div className="flex flex-col-reverse mx-auto md:mx-0 md:flex-row gap-2 md:gap-8">
              <Link
                type="button"
                role="button"
                href="/#be-part-of-the-solution"
                className="mx-auto md:mx-0 my-0 md:my-7 px-4 py-4 md:py-0 inline-flex items-center text-sm font-semibold rounded-lg border border-racing-green-900 text-racing-green-900 hover:border-blue-600 hover:text-blue-600 disabled:opacity-50 disabled:pointer-events-none dark:hover:text-blue-500 dark:hover:border-blue-600"
              >
                Learn more
              </Link>
              <h2 className="text-lg md:text-xl lg:text-xl pt-5">
                {"Don't"} be part of the part of the problem.
                <br />
                Be part of the solution.
                <br />
                Take action today.
              </h2>
            </div>
          </div>

          <div className="flex flex-col h-full items-center justify-center md:hidden text-racing-green-900 mx-[2%] w-[96%] text-center z-10 absolute left-0 top-0">
            <h1 className="text-5xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold">
              Transition <br /> to Green Energy
            </h1>
            <div className="flex flex-col-reverse mx-auto md:mx-0 md:flex-row gap-2 md:gap-8">
              <Link
                type="button"
                role="button"
                href="/#be-part-of-the-solution"
                className="mx-auto md:mx-0 my-0 md:my-7 px-4 py-4 md:py-0 inline-flex items-center text-sm font-semibold rounded-lg border border-racing-green-900 text-racing-green-900 hover:border-blue-600 hover:text-blue-600 disabled:opacity-50 disabled:pointer-events-none dark:hover:text-blue-500 dark:hover:border-blue-600"
              >
                Learn more
              </Link>
              <h2 className="text-lg md:text-xl lg:text-xl pt-5">
                {"Don't"} be part of the part of the problem.
                <br />
                Be part of the solution.
                <br />
                Take action today.
              </h2>
            </div>
          </div>

          <Image
            src={HomePageBackground}
            alt="Home Page Background Depicting Turbines and Greenery"
            className="object-cover object-right-bottom z-[1] opacity-50 md:opacity-100"
            priority
          />
        </div>
      </div>

      <div className="flex flex-col" id="be-part-of-the-solution">
        <ImgSection
          title="Why Go Green"
          headline="Preserve the planet for future generations."
          description="Implementing green practices in homes is crucial for mitigating the adverse impacts of fossil fuels on the environment. By transitioning to renewable energy sources and adopting eco-friendly practices, homeowners can significantly reduce their carbon footprint and contribute to the global effort to combat climate change."
          image={ChargedPluggedIntoGlobe}
          id="why-go-green"
          url="/#why-go-green"
        />

        <Separator />

        <ImgSection
          title="Savings and Rebates"
          headline="Harness eco-friendly practices for financial benefits."
          description="Implementing green practices in homes not only benefits the environment but also offers substantial savings and potential tax incentives for homeowners. By investing in energy-efficient appliances, insulation, and renewable energy systems, homeowners can benefit financially due to lower utility bills, rebates, tax credits, and incentives offered by the government, and the increased resale value of homes."
          image={PlantsBehindCoinStacks}
          id="savings-and-rebates"
          direction="right"
          url="/savings-and-rebates"
        />

        <Separator />

        <ImgSection
          title="Reduce Your Impact"
          headline="Transform your habits for a greener tomorrow."
          description="Reducing your environmental impact is crucial for safeguarding our planet's health and sustainability. By adopting green practices in your energy consumption, you can play a vital role in mitigating climate change and preserving natural resources. Start by understanding the cleanliness of your energy use and exploring cleaner energy options such as renewables like solar and wind energy."
          image={GlobeHands}
          id="reduce-your-impact"
          url="/reduce-your-impact"
        />

        <Separator />

        <ImgSection
          title="Clean Energy Programs"
          headline="Discover clean energy programs and incentives."
          description="Clean energy programs offer invaluable assistance to homeowners seeking to embrace eco-friendly practices and reduce their environmental footprint. These programs encompass a range of areas, including renewable energy, energy efficiency, waste management, transportation, and more. By participating in these programs, homeowners can access resources, incentives, and guidance to transition towards sustainable practices and contribute to a greener future."
          image={PlantInJar}
          id="clean-energy-programs"
          direction="right"
          url="/clean-energy-programs"
        />
      </div>

      <Footer />
    </main>
  );
}
