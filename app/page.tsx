"use client";

import Link from "next/link";
import Image from "next/image";

import { useState } from "react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator, { Divider } from "@/app/components/Separator";
import { ImgSection } from "@/app/components/Section";

import HomePageBackground from "@/public/images/home/home-page-background.svg";
import ChargedPluggedIntoGlobe from "@/public/images/home/charger-plugged-into-globe.jpg";
import PlantsBehindCoinStacks from "@/public/images/home/plants-behind-coin-stacks.png";
// import GlobeHands from "@/public/images/home/globe-hands.png";
import PlantInJar from "@/public/images/home/plant-in-money.jpg";
// import MountainBottom from "@/public/mountain-bottom.svg";

function DonationButton({
  amount,
  text,
  className = "",
}: {
  amount?: number;
  text?: string;
  className?: string;
}) {
  if (!amount && !text) return null;
  return (
    <button
      type="button"
      className="text-center py-1 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-3xl border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none"
    >
      <p className="mx-auto">{amount ? `$${amount}` : text}</p>
    </button>
  );
}

export default function Home() {
  const [donateAmount, setDonateAmount] = useState(5);

  // function plus() {
  //   document.getElementById("item_count").value = ++current_count;
  //   document.getElementById("subtotal").innerHTML = ` $${
  //     subtotal * document.getElementById("item_count").value
  //   }`;
  // }

  // function minus() {
  //   if (current_count < 2) {
  //     current_count = 1;
  //     document.getElementById("item_count").value = 1;
  //     document.getElementById("subtotal").innerHTML = ` $${
  //       subtotal * document.getElementById("item_count").value
  //     }`;
  //   } else {
  //     document.getElementById("item_count").value = --current_count;
  //     document.getElementById("subtotal").innerHTML = ` $${
  //       subtotal * document.getElementById("item_count").value
  //     }`;
  //   }
  // }

  const scrollEl = document.documentElement;
  const root = document.documentElement;

  let scrollPos: number;

  // update css property on scroll
  function animation() {
    // check the scroll position has changed
    if (scrollPos !== scrollEl.scrollTop) {
      // reset the seen scroll position
      scrollPos = scrollEl.scrollTop;
      // update css property --scrollPos with scroll position in pixels
      root.style.setProperty("--scrollPos", scrollPos + "px");
    }

    // call animation again on next animation frame
    window.requestAnimationFrame(animation);
  }

  // start animation on next animation frame
  window.requestAnimationFrame(animation);

  return (
    <main className="flex flex-col min-h-screen w-full">
      <div className="flex flex-col min-h-screen w-full">
        <Navbar />
        <div className="relative flex justify-end grow w-full bg-green-white-100">
          <div className="flex flex-col items-center md:items-start justify-center md:justify-start absolute left-0 z-10 w-[96%] mx-[2%] md:w-[90%] md:mx-[5%] h-full text-racing-green-900 text-center md:text-left pt-0 md:pt-32">
            <h1 className="~sm/2xl:~text-5xl/7xl font-bold">
              Transition <br /> to Green Energy
            </h1>
            <div className="flex flex-col-reverse mx-auto md:mx-0 md:flex-row gap-2 md:gap-8">
              <Link
                type="button"
                role="button"
                href="/#be-part-of-the-solution"
                className="mx-auto md:mx-0 my-0 md:my-7 px-4 py-4 md:py-0 inline-flex items-center text-sm font-semibold rounded-lg border-2 bg-racing-green-700 bg-opacity-10 border-racing-green-900 text-racing-green-900 hover:border-racing-green-600 hover:text-racing-green-600"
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

          {/* <Image
            src={HomePageBackground}
            alt="Home Page Background Depicting Turbines and Greenery"
            className="object-cover object-right-bottom opacity-50 md:opacity-90"
            priority
          /> */}

          <svg
            className="object-cover object-right-bottom opacity-50 md:opacity-90"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 6672 2192"
            preserveAspectRatio="xMaxYMax slice"
          >
            <defs>
              <style>
                {``}
              </style>
            </defs>
            <path
              fill="#a4ac95"
              d="M4446.3 1448.2c76.481-47.244 148.63-76.91 264.74-106.44 287.57-73.128 467.37-86.94 701.04-130.39 0 0 650.46-467.53 1010.1-456.95 112.52 3.309 252.92 147.89 252.92 147.89l5.657 1077.6-2251.4-5.657z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#294e2a"
              d="M6113.6 1195s154.8-150.24 246.05-195.2c96.949-47.775 313.98-77.738 313.98-77.738l-5.657 533.16-521.84 18.385z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#d3d5c5"
              d="M3210 1908v-52s130.43-96.813 207.61-106.95c126.04-16.55 277.39-91.341 384.09-118.09 108.98-27.319 334.3-42.964 334.3-42.964v290z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#899b7a"
              d="M2852.3 2040.7c368.67-178 1115.2-714.14 1617.9-579.25 444.8 119.33 957.73-329.83 1397.8-295.46 375.6 29.335 392.33 54.001 606 262l-120 468z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#002710"
              d="M4314.2 1846.5s1025.2-352.23 1556-376.87c112.97-5.244 337.03 38.928 337.03 38.928l-95.268 637.88h-1810.1z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#001409"
              d="M-6.161 2198.9s3424.9-402.22 3976.6-371.61c913.57 50.694 1661.3-98.936 1849.6-250.71 223.87-180.5 654.64-191.13 847-115.07l2.929 735.53z"
              paint-order="fill markers stroke"
            />
            <path
              d="m5267.2 777.04-37.295.207-18.131 1022.7 69.664-6.671z"
              paint-order="fill markers stroke"
            />
            <path
              d="M5247.8 789.97a36.977 38.076 0 0 1-37.201-37.688 36.977 38.076 0 0 1 36.45-38.458 36.977 38.076 0 0 1 37.496 37.376 36.977 38.076 0 0 1-36.146 38.762"
              paint-order="fill markers stroke"
            />
            <path
              d="M5244.886 404.35c-30.677.413-23.734 324.69-23.734 324.69l2.664-.006c-137.15 26.916-379.35 142.96-373.71 153.23 6.269 11.408 381.71-104.92 393.67-109.21l-7.343-22.803-6.735-21.234 15.19-.034 15.187.034-6.734 21.233-7.344 22.803c11.957 4.293 387.4 120.62 393.67 109.21 5.644-10.272-236.55-126.32-373.71-153.23l2.664.006s6.944-324.28-23.732-324.69z"
              paint-order="fill markers stroke"
              className="rotate"

            />
            <path
              fill="#6e7b66"
              d="m4494.9 1064.8-23.738.134-11.54 659.97 44.34-4.306z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#6e7b66"
              d="M4482.6 1073.2a23.535 24.571 0 0 1-23.678-24.321 23.535 24.571 0 0 1 23.2-24.818 23.535 24.571 0 0 1 23.866 24.12 23.535 24.571 0 0 1-23.006 25.014"
              paint-order="fill markers stroke"
            />
            <path
              fill="#6e7b66"
              d="M4480.736 824.347c-19.525.267-15.106 209.532-15.106 209.532l1.695-.004c-87.294 17.37-241.452 92.257-237.862 98.884 3.99 7.362 242.954-67.708 250.567-70.476l-4.674-14.716-4.287-13.703 9.668-.021 9.667.021-4.286 13.703-4.675 14.716c7.61 2.77 246.577 77.84 250.567 70.476 3.593-6.629-150.561-81.518-237.862-98.884l1.695.004s4.42-209.267-15.105-209.532z"
              paint-order="fill markers stroke"
              className="origin-center animate-spin"
            >
              {/* <animateTransform
                attributeName="transform"
                attributeType="XML"
                type="rotate"
                from="0 60 70"
                to="360 60 70"
                dur="10s"
                repeatCount="indefinite"
              /> */}
            </path>
            {/* <path
              d="M6089.6 1146.9h19.622l1.591 328.27-23.688-.177 2.475-323.15z"
              paint-order="fill markers stroke"
            /> */}
            {/* <path
              d="M6090 1156c-185.63-249.53-123.88-544.92 0-850 65.575 179.72 95.11 331.67 75 538l61-84c95.561 338.52-48.648 325.59-136 396z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#080a04"
              d="m6652.8 928.86-126 2 91-21 9-24-111 20 90.222-43.646 16.778-22.354-94 35c38.667-18.333 61.748-57.447 116-55l-21-31-77 37 41-48 38-7-65-1 29-40 26 8 7-32s-22 4-35 6-40 6-40 6l17-28 61 12-6-32-56 4-4-11 51-10 18-16-69-8 13-19 68 13-11-30-58-6 13-17 30 12 16-15-69-15 43-8 41 11-12-15h-32l-12-12 59-6-20-17h-21l2-19 29 4-19-27 1-21 17 10 7-50-2 35 6 23 13-8-11 24 22-4-16 23 19 12-25 14h20l-14 18 11 16-16 16 15 16 3 14-24 4 12 13 14 3 2 28-33 3 11 17 19 7 1 18-28 12v23l18 7v15l-13 10 21.464 20.99-1.354 23.839-27.11 2.172c26.285-46.462 12.418 24.809 12 37l19 1-10.566 33.293-1.435 13.707 9 9-9 25zM5764 1174l-4-64-118 28 46-46 74-24-96-20 4-32 50 8 36 18-12-64-72 22 26-50 28-2 12-20 40-6-10 34 88 14-76 8 12 24 38 8-6 46-36-8 96 34-54 22-26 16-22 52zm615 160 4.198-64 123.85 28-48.28-46-77.67-24 100.76-20-4.198-32-52.479 8-37.785 18 12.595-64 75.57 22-27.289-50-29.388-2-12.595-20-41.984-6 10.496 34-92.364 14 79.77 8-12.596 24-39.884 8 6.298 46 37.785-8-100.76 34 56.678 22 27.289 16 23.09 52z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#080a04"
              d="m5932 1162-2-44-72 14 6-34 64-10 4-36-64 14-10-50h52l12-44-148-16 24-26 104 20 56 22-4 62 72 14 32 52-114-38 52 30 118 82-88-22-90-56 40 56zm-1896 324v-70l-64 40-12-46 70-18-6-36-86 26-2-54 94 6-8-34h-78l-10 18-2-30 46-14 28 16 36-16-56-32 46-14 26 22-14 22 92 40-80-20 24 34 76 40-90 4v60l56-8-20 36-30 2-26 30z"
              paint-order="fill markers stroke"
            />
            <path
              fill="#080a04"
              d="m4212 1446-2-76-50 42 12-66 40-12-16-28-60 2 66-28 54 30-2 30-22 16 40 24 64-24 10 42-108-4 82 22h-84z"
              paint-order="fill markers stroke"
            /> */}
          </svg>
        </div>
      </div>

      <div className="flex flex-col" id="be-part-of-the-solution">
        <ImgSection
          title="Why Go Green"
          headline="Preserve the planet for future generations."
          description="Implementing green practices in homes is crucial for mitigating the adverse impacts of fossil fuels on the environment. By transitioning to renewable energy sources and adopting eco-friendly practices, homeowners can significantly reduce their carbon footprint and contribute to the global effort to combat climate change."
          image={ChargedPluggedIntoGlobe}
          id="why-go-green"
          url="/why-go-green"
        />

        {/* <Separator /> */}
        {/* <Divider /> */}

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
          title="Clean Energy Programs"
          headline="Discover clean energy programs and incentives."
          description="Clean energy programs offer invaluable assistance to homeowners seeking to embrace eco-friendly practices and reduce their environmental footprint. These programs encompass a range of areas, including renewable energy, energy efficiency, waste management, transportation, and more. By participating in these programs, homeowners can access resources, incentives, and guidance to transition towards sustainable practices and contribute to a greener future."
          image={PlantInJar}
          id="clean-energy-programs"
          direction="left"
          url="/clean-energy-programs"
        />

        <div
          className="bg-green-white-300 rounded-lg p-5 m-5 flex flex-col justify-center px-[8%] mx-auto sm:max-w-[55%] text-center"
          id="donate"
        >
          <h3 className="text-3xl font-bold pt-2 pb-3">
            Donate to the Climate Change Defense Fund
          </h3>

          <p className="py-5">
            We use donations to run and take on all of the important projects we
            do. Your consideration of a donation would be greatly appreciated!
          </p>

          <div className="text-black text-left prose prose-md">
            <form className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="input-label"
                  className="block text-sm font-medium mb-5 dark:text-white"
                >
                  Donation Amount
                </label>
                {/* <input
                  type="email"
                  id="input-label"
                  className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                  placeholder="$5"
                /> */}
                <div className="grid grid-cols-3 gap-5 text-center mx-2">
                  <DonationButton amount={5} />
                  <DonationButton amount={10} />
                  <DonationButton amount={20} />
                  <DonationButton amount={30} />
                  <DonationButton amount={50} />
                  <DonationButton amount={100} />
                  <DonationButton
                    className="justify-center items-center"
                    text="Custom"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="input-label"
                  className="block text-sm font-medium mb-2 dark:text-white"
                >
                  From
                </label>
                <input
                  type="email"
                  id="input-label"
                  className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                  placeholder="you@site.com"
                />
              </div>
              <div>
                <label
                  htmlFor="input-label"
                  className="block text-sm font-medium mb-2 dark:text-white"
                >
                  Message
                </label>
                <input
                  type="email"
                  id="input-label"
                  className="py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                  placeholder="you@site.com"
                />
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
