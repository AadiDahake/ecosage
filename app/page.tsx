"use client";

import Link from "next/link";
import CountUp from "react-countup";
import React, { useEffect, useState } from "react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "@/app/components/Separator";
import { ImgSection } from "@/app/components/Section";

// import HomePageBackground from "@/public/images/home/home-page-background.svg";
import ChargedPluggedIntoGlobe from "@/public/images/home/charger-plugged-into-globe.jpg";
import PlantsBehindCoinStacks from "@/public/images/home/plants-behind-coin-stacks.png";
// import GlobeHands from "@/public/images/home/globe-hands.png";
import PlantInJar from "@/public/images/home/plant-in-money.jpg";
// import MountainBottom from "@/public/mountain-bottom.svg";

function DonationButton({
  amount,
  text,
  className = "",
  onClick,
}: {
  amount?: number;
  text?: string;
  className?: string;
  onClick?: () => void;
}) {
  if (!amount && !text) return null;
  return (
    <button
      type="button"
      className={`hover:-translate-y-1 hover:scale-110 transition ease-in-out delay-75 duration-200 text-center py-1 px-4 inline-flex items-center gap-x-2 text-sm font-medium rounded-3xl border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none ${className}`}
      onClick={onClick}
    >
      <p className="mx-auto">{amount ? `$${amount}` : text}</p>
    </button>
  );
}

export default function Home() {
  const [donation, setDonation] = useState<number | "Custom">();
  const [from, setFrom] = useState("");
  const [message, setMessage] = useState("");
  const [customAmount, setCustomAmount] = useState<number>();
  const [totalAmountRaised, setTotalAmountRaised] = useState(1233912);

  useEffect(() => {
    const scrollEl = document.documentElement;
    const root = document.documentElement;

    let scrollPos: number;

    function animation() {
      if (scrollPos !== scrollEl.scrollTop) {
        scrollPos = scrollEl.scrollTop;
        root.style.setProperty("--scrollPos", scrollPos + "px");
      }
      window.requestAnimationFrame(animation);
    }

    window.requestAnimationFrame(animation);
  }, []);

  return (
    <main className="flex flex-col min-h-screen w-full">
      <div className="flex flex-col min-h-screen w-full">
        <Navbar />
        <div className="relative flex justify-end grow w-full bg-green-white-200">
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

          <svg
            className="object-cover object-right-bottom opacity-50 md:opacity-90"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 6672 2192"
            preserveAspectRatio="xMaxYMax slice"
          >
            <g
              id="fifthHill"
              className="landscape__layer"
              style={{ "--offset": 1.6 } as React.CSSProperties}
            >
              <path
                fill="#a4ac95"
                d="M 4446.3 1448.2 c 76.481 -47.244 148.63 -76.91 264.74 -106.44 c 294.96 -46.76 540.96 -29.76 701.04 -130.39 c 0 0 650.46 -467.53 1010.1 -456.95 c 112.52 3.309 252.92 147.89 252.92 147.89 l 5.657 1077.6 l -2251.4 -5.657 z"
                paintOrder="fill markers stroke"
              />
            </g>

            <g
              id="fourthHill"
              className="landscape__layer"
              style={{ "--offset": 1.2 } as React.CSSProperties}
            >
              <path
                fill="#294e2a"
                d="M6113.6 1195s154.8-150.24 246.05-195.2c96.949-47.775 313.98-77.738 313.98-77.738l-5.657 533.16-521.84 18.385z"
                paintOrder="fill markers stroke"
              />
            </g>

            <g
              id="thirdHill"
              className="landscape__layer"
              style={{ "--offset": 0.8 } as React.CSSProperties}
            >
              <path
                fill="#899b7a"
                d="M2852.3 2040.7c368.67-178 1115.2-714.14 1617.9-579.25 444.8 119.33 957.73-329.83 1397.8-295.46 375.6 29.335 392.33 54.001 606 262l-120 468z"
                paintOrder="fill markers stroke"
              />
            </g>

            <g
              id="secondHill"
              className="landscape__layer"
              style={{ "--offset": 0.4 } as React.CSSProperties}
            >
              <path
                fill="#002710"
                d="M4314.2 1846.5s1025.2-352.23 1556-376.87c112.97-5.244 337.03 38.928 337.03 38.928l-95.268 637.88h-1810.1z"
                paintOrder="fill markers stroke"
              />
            </g>

            <g id="fartherWindmill" className="landscape__layer">
              <path
                fill="#6e7b66"
                d="m4494.9 1064.8-23.738.134-11.54 659.97 44.34-4.306z"
                paintOrder="fill markers stroke"
              />
              <path
                fill="#6e7b66"
                d="M4482.6 1073.2a23.535 24.571 0 0 1-23.678-24.321 23.535 24.571 0 0 1 23.2-24.818 23.535 24.571 0 0 1 23.866 24.12 23.535 24.571 0 0 1-23.006 25.014"
                paintOrder="fill markers stroke"
              />
              <path
                fill="#6e7b66"
                d="M4480.736 824.347c-19.525.267-15.106 209.532-15.106 209.532l1.695-.004c-87.294 17.37-241.452 92.257-237.862 98.884 3.99 7.362 242.954-67.708 250.567-70.476l-4.674-14.716-4.287-13.703 9.668-.021 9.667.021-4.286 13.703-4.675 14.716c7.61 2.77 246.577 77.84 250.567 70.476 3.593-6.629-150.561-81.518-237.862-98.884l1.695.004s4.42-209.267-15.105-209.532z"
                paintOrder="fill markers stroke"
                className="origin-[4483px_1050px] animate-[spin_7s_linear_infinite]"
              />
            </g>

            <g id="firstHill">
              <path
                fill="#001409"
                d="M-6.161 2198.9s3424.9-402.22 3976.6-371.61c913.57 50.694 1661.3-98.936 1849.6-250.71 223.87-180.5 654.64-191.13 847-115.07l2.929 735.53z"
                paintOrder="fill markers stroke"
              />
            </g>

            <g
              id="closerWindmill"
              className="landscape__layer"
              style={{ "--offset": -0.07 } as React.CSSProperties}
            >
              <path
                d="m5267.2 777.04-37.295.207-18.131 1022.7 69.664-6.671z"
                paintOrder="fill markers stroke"
              />
              <path
                d="M5247.8 789.97a36.977 38.076 0 0 1-37.201-37.688 36.977 38.076 0 0 1 36.45-38.458 36.977 38.076 0 0 1 37.496 37.376 36.977 38.076 0 0 1-36.146 38.762"
                paintOrder="fill markers stroke"
              />
              <path
                d="M5244.886 404.35c-30.677.413-23.734 324.69-23.734 324.69l2.664-.006c-137.15 26.916-379.35 142.96-373.71 153.23 6.269 11.408 381.71-104.92 393.67-109.21l-7.343-22.803-6.735-21.234 15.19-.034 15.187.034-6.734 21.233-7.344 22.803c11.957 4.293 387.4 120.62 393.67 109.21 5.644-10.272-236.55-126.32-373.71-153.23l2.664.006s6.944-324.28-23.732-324.69z"
                paintOrder="fill markers stroke"
                className="origin-[5248px_750px] animate-[spinUpsideDown_4s_linear_infinite]"
              />
            </g>

            <g
              id="tree"
              className="landscape__layer"
              style={{ "--offset": -0.07 } as React.CSSProperties}
            >
              <path
                d="M6089.6 1146.9h19.622l1.591 328.27-23.688-.177 2.475-323.15z"
                paintOrder="fill markers stroke"
              />
              <path
                d="M6090 1156c-185.63-249.53-123.88-544.92 0-850 65.575 179.72 95.11 331.67 75 538l61-84c95.561 338.52-48.648 325.59-136 396z"
                paintOrder="fill markers stroke"
              />
            </g>
          </svg>
        </div>
      </div>

      <div className="flex flex-col items-center" id="be-part-of-the-solution">
        <ImgSection
          title="Why Go Green"
          headline="Preserve the planet for future generations."
          description="Implementing green practices in homes is crucial for mitigating the adverse impacts of fossil fuels on the environment. By transitioning to renewable energy sources and adopting eco-friendly practices, homeowners can significantly reduce their carbon footprint and contribute to the global effort to combat climate change."
          image={ChargedPluggedIntoGlobe}
          id="why-go-green"
          url="/why-go-green"
        />

        <Separator className="fill-racing-green-900" />

        <ImgSection
          title="Savings and Rebates"
          headline="Harness eco-friendly practices for financial benefits."
          description="Implementing green practices in homes not only benefits the environment but also offers substantial savings and potential tax incentives for homeowners. By investing in energy-efficient appliances, insulation, and renewable energy systems, homeowners can benefit financially due to lower utility bills, rebates, tax credits, and incentives offered by the government, and the increased resale value of homes."
          image={PlantsBehindCoinStacks}
          id="savings-and-rebates"
          direction="right"
          url="/savings-and-rebates"
        />

        <Separator className="fill-racing-green-900" />

        <ImgSection
          title="Clean Energy Programs"
          headline="Discover clean energy programs and incentives."
          description="Clean energy programs offer invaluable assistance to homeowners seeking to embrace eco-friendly practices and reduce their environmental footprint. These programs encompass a range of areas, including renewable energy, energy efficiency, waste management, transportation, and more. By participating in these programs, homeowners can access resources, incentives, and guidance to transition towards sustainable practices and contribute to a greener future."
          image={PlantInJar}
          id="clean-energy-programs"
          direction="left"
          url="/clean-energy-programs"
        />

        <Separator className="fill-racing-green-900" />

        <div
          className="bg-green-white-300 rounded-lg p-5 m-5 flex flex-col justify-center items-center px-[8%] max-w-none sm:max-w-[80%] md:max-w-[70%] lg:max-w-[65%] text-center"
          id="donate"
        >
          <h3 className="text-3xl font-bold pt-2 pb-3">
            Donate to the Climate Change Defense Fund
          </h3>

          <p className="py-5">
            We use donations to run and take on all of the important projects we
            do. Your consideration of a donation would be greatly appreciated!
          </p>

          <CountUp end={totalAmountRaised} className="text-3xl font-bold" prefix="$" />

          <div className="text-black text-left prose md:prose-md lg:prose-lg w-full">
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
                <div className="grid grid-cols-3 gap-5 text-center mx-4">
                  <DonationButton
                    amount={5}
                    onClick={() => setDonation(5)}
                    className={
                      donation === 5 ? `!bg-green-white-200 scale-105` : ""
                    }
                  />
                  <DonationButton
                    amount={10}
                    onClick={() => setDonation(10)}
                    className={
                      donation === 10 ? `!bg-green-white-200 scale-105` : ""
                    }
                  />
                  <DonationButton
                    amount={20}
                    onClick={() => setDonation(20)}
                    className={
                      donation === 20 ? `!bg-green-white-200 scale-105` : ""
                    }
                  />
                  <DonationButton
                    amount={30}
                    onClick={() => setDonation(30)}
                    className={
                      donation === 30 ? `!bg-green-white-200 scale-105` : ""
                    }
                  />
                  <DonationButton
                    amount={50}
                    onClick={() => setDonation(50)}
                    className={
                      donation === 50 ? `!bg-green-white-200 scale-105` : ""
                    }
                  />
                  <DonationButton
                    amount={100}
                    onClick={() => setDonation(100)}
                    className={
                      donation === 100 ? `!bg-green-white-200 scale-105` : ""
                    }
                  />
                  <div />
                  <DonationButton
                    text="Custom"
                    onClick={() => setDonation("Custom")}
                    className={
                      donation === "Custom"
                        ? `!bg-green-white-200 scale-105`
                        : ""
                    }
                  />
                  <div />
                </div>
              </div>
              {donation === "Custom" ? (
                <div className="mx-4">
                  <input
                    type="email"
                    id="input-label"
                    className="py-3 px-4 block w-full border-racing-green-700 rounded-lg text-sm focus:border-racing-green-700 focus:ring-racing-green-700 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                    placeholder="Amount in USD"
                    onChange={(e) => setCustomAmount(Number(e.target.value))}
                    value={customAmount}
                  />
                </div>
              ) : null}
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
                  className="py-3 px-4 block w-full border-racing-green-700 rounded-lg text-sm focus:border-racing-green-700 focus:ring-racing-green-700 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                  placeholder="NAME or example@domain.com"
                  onChange={(e) => setFrom(e.target.value)}
                  value={from}
                />
              </div>
              <div>
                <label
                  htmlFor="input-label"
                  className="block text-sm font-medium mb-2 dark:text-white"
                >
                  Message
                </label>
                <textarea
                  id="input-label"
                  className="resize-y py-3 px-4 block w-full border-gray-200 rounded-lg text-sm focus:border-blue-500 focus:ring-blue-500 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-neutral-400 dark:placeholder-neutral-500 dark:focus:ring-neutral-600"
                  placeholder="Body"
                  onChange={(e) => setMessage(e.target.value)}
                  value={message}
                ></textarea>
              </div>
              <div className="flex flex-col items-center">
                <button
                  className="uppercase hover:-translate-y-1 hover:scale-110 transition ease-in-out delay-75 duration-200 my-4 hover:shadow-form rounded-md bg-racing-green-900 py-3 px-8 text-base font-semibold text-white outline-none"
                  onClick={(event) => {
                    setMessage("");
                    setFrom("");

                    if (donation === "Custom" && customAmount) {
                      setTotalAmountRaised(totalAmountRaised + customAmount);
                    } else if (donation && typeof donation === "number") {
                      setTotalAmountRaised(totalAmountRaised + donation);
                    }

                    setDonation(undefined);
                    setCustomAmount(undefined);

                    event.preventDefault();
                  }}
                >
                  Donate
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
