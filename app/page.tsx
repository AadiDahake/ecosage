"use client";

import Link from "next/link";
import CountUp from "react-countup";
import toast, { Toaster } from "react-hot-toast";
import React, { useEffect, useState } from "react";
import {
  IconAlertTriangleFilled,
  IconCurrencyDollar,
} from "@tabler/icons-react";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "@/app/components/Separator";
import { ImgSection } from "@/app/components/Section";

import ChargedPluggedIntoGlobe from "@/public/images/home/charger-plugged-into-globe.jpg";
import PlantsBehindCoinStacks from "@/public/images/home/plants-behind-coin-stacks.png";
import PlantInJar from "@/public/images/home/plant-in-money.jpg";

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
      className={`hover:-translate-y-1 hover:scale-110 transition ease-in-out delay-75 duration-200 text-center py-1 inline-flex items-center gap-x-2 text-sm font-medium rounded-3xl border border-gray-200 bg-white text-gray-800 shadow-sm hover:bg-gray-50 disabled:opacity-50 disabled:pointer-events-none ${className}`}
      onClick={onClick}
    >
      <p className="mx-auto text-center">{amount ? `$${amount}` : text}</p>
    </button>
  );
}

export default function Home() {
  const [donation, setDonation] = useState<number | "other">();
  const [otherAmount, setOtherAmount] = useState<number>();
  const [totalAmountRaised, setTotalAmountRaised] = useState(1233912);
  const [totalAmountPreviouslyRaised, setTotalAmountPreviouslyRaised] =
    useState<number>();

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

    // window.addEventListener("scroll", setScrollPos);

    // return window.removeEventListener("scroll", setScrollPos);
  }, []);

  return (
    <main className="flex flex-col min-h-screen w-full">
      <div className="flex flex-col min-h-screen w-full">
        <Navbar />
        <div className="relative flex justify-end grow w-full bg-green-white-200">
          <div className="flex flex-col items-center md:items-start justify-center md:justify-start absolute left-0 z-10 w-[96%] mx-[2%] md:w-[90%] md:mx-[5%] h-full text-racing-green-900 text-center md:text-left pt-0 md:pt-32">
            <h1 className="~sm/2xl:~text-5xl/7xl font-extrabold">
              Transition <br /> to Green Energy
            </h1>
            <div className="flex flex-col-reverse ~sm/2xl:~gap-2/8 md:flex-row mx-auto md:mx-0">
              <Link
                type="button"
                role="button"
                href="/#be-part-of-the-solution"
                className="mx-auto md:mx-0 my-0 md:my-7 px-4 py-4 md:py-0 inline-flex items-center text-sm font-semibold rounded-lg border-2 bg-racing-green-700 bg-opacity-10 border-racing-green-900 text-racing-green-900 hover:border-racing-green-700 hover:text-racing-green-700"
              >
                Learn more
              </Link>
              <h2 className="text-lg md:text-xl lg:text-xl pt-5 font-medium">
                {"Don't"} be part of the problem.
                <br />
                Be part of the solution.
                <br />
                Take action today.
              </h2>
            </div>
          </div>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="object-cover object-right-bottom opacity-50 md:opacity-90"
            preserveAspectRatio="xMaxYMax slice"
            viewBox="0 0 6672 2192"
          >
            <path
              id="fifthHill"
              fill="#a4ac95"
              d="M4265.342 1519.204c.65-89.894 260.623-179.073 393.103-216.89 291.42-83.19 551.479-37.65 711.559-138.28 204.562-128.593 619.49-472.347 981.172-409.614 204.245 35.426 321.048 146.986 321.048 146.986l-.26 1078.586-2409.965 1.7z"
              className="landscape__layer"
              style={{ "--offset": 1.6 } as React.CSSProperties}
            />
            <path
              id="fourthHill"
              fill="#294e2a"
              d="M6113.6 1195s154.8-150.24 246.05-195.2c96.949-47.775 312.747-77.41 312.747-77.41l-.096 541.214-526.168 10.003z"
              className="landscape__layer"
              style={{ "--offset": 1.2 } as React.CSSProperties}
            />
            <path
              id="thirdHill"
              fill="#899b7a"
              d="M2399.979 2082.776c368.67-178 1567.521-756.216 2070.221-621.326 444.8 119.33 957.73-329.83 1397.8-295.46 375.6 29.335 392.33 54.001 606 262l2.73 650.234z"
              className="landscape__layer"
              style={{ "--offset": 0.8 } as React.CSSProperties}
            />
            <g fill="#6e7b66" id="fartherWindmill" className="landscape__layer">
              <path
                d="m4494.9 1064.8-23.738.134-11.54 659.97 44.34-4.306z"
              />
              <path
                d="M4482.6 1073.2a23.535 24.571 0 0 1-23.678-24.321 23.535 24.571 0 0 1 23.2-24.818 23.535 24.571 0 0 1 23.866 24.12 23.535 24.571 0 0 1-23.006 25.014"
              />
              <path
                d="m 4482.46,754.121 c -8.56,5.311 -17.03,185.889 -17.48,280.449 -82.96,48.86 -227.32,141.72 -227.63,151.53 8.68,4.65 162,-74.34 245.66,-121.72 83.48,47.33 237.73,126.82 246.43,122.16 -0.32,-9.89 -146.88,-104.09 -229.52,-152.63 -0.48,-94.742 -8.92,-274.49 -17.46,-279.789 z m 0,283.389 5.77,0.01 -4.22,7.33 -0.49,0.85 -0.75,-1.29 -3.96,-6.89 z"
                className="origin-[4484px_1050px] animate-[spin_7s_linear_infinite]"
              />
            </g>
            <path
              id="secondHill"
              fill="#002710"
              d="M4109.046 1902.099s948.657-527.043 1511.58-520.154c272.87 3.34 580.096 237.255 580.096 237.255l-196.613 564.429h-1810.1z"
              className="landscape__layer"
              style={{ "--offset": 0.4 } as React.CSSProperties}
            />
            <g
              id="closerWindmill"
              className="landscape__layer"
              style={{ "--offset": -0.07 } as React.CSSProperties}
            >
              <path d="m5267.2 777.04-37.295.207-18.131 1022.7 69.664-6.671z" />
              <path d="M5247.8 789.97a36.977 38.076 0 0 1-37.201-37.688 36.977 38.076 0 0 1 36.45-38.458 36.977 38.076 0 0 1 37.496 37.376 36.977 38.076 0 0 1-36.146 38.762" />
              <path
                fill="#000"
                d="m 5247.6465,340.34766 c -12.151,7.53803 -24.1788,266.53784 -24.584,398.25586 l 1.5762,-0.002 c -116.3465,68.43317 -320.8116,199.89917 -321.25,213.74024 12.283,6.58224 231.0438,-106.21687 347.9531,-172.60157 117.5668,66.57949 332.974,177.54986 345.1602,171.01954 -0.4423,-13.96213 -208.5172,-147.62916 -324.2989,-215.53125 -0.5875,-132.66975 -12.5039,-387.40375 -24.5566,-394.88086 z m 0,398.21484 11.5097,0.0195 -7.5175,13.07031 -2.1524,3.71289 -1.2343,-2.13085 -8.4297,-14.65821 z"
                className="origin-[5248px_750px] animate-[spinUpsideDown_4s_linear_infinite]"
              />
            </g>
            <g
              id="tree"
              className="landscape__layer"
              style={{ "--offset": -0.07 } as React.CSSProperties}
            >
              <path d="M6089.6 1146.9h19.622l1.591 328.27-23.688-.177 2.475-323.15z" />
              <path d="M6095.588 1158.183c-92.611-6.948-267.155-476.09 0-850 120.649 196.094 96.882 542.226 75 538-21.881-4.225 101.762-135.28 101.762-135.28 51.645 410.676-170.457 447.753-176.762 447.28z" />
            </g>
            <path
              id="firstHill"
              fill="#001409"
              d="M0 2192.018s3418.819-395.81 3970.519-365.2c913.57 50.694 1661.22-98.464 1849.52-250.238 223.87-180.5 659.653-189.98 852.013-113.92l.3 729.367z"
            />
          </svg>

          {/* <svg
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
          </svg> */}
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
          className="bg-green-white-300 rounded-lg p-7 m-5 flex flex-col justify-center items-center px-[8%] max-w-none sm:max-w-[80%] md:max-w-[70%] lg:max-w-[65%] text-center"
          id="donate"
        >
          <h3 className="text-3xl font-bold pt-2 pb-3 text-black">
            Donate to the Climate Defense Fund
          </h3>

          <p className="pt-3 pb-5 text-black">
            We use donations to run and take on all of the important projects we
            do. Your consideration of a donation would be greatly appreciated!
          </p>

          <div className="text-2xl font-semibold text-center">
            <p className="pb-1">So far, {"we've"} raised</p>
            <CountUp
              start={totalAmountPreviouslyRaised}
              end={totalAmountRaised}
              prefix="$"
              suffix="*"
              enableScrollSpy={true}
              className="text-3xl font-bold"
            />
            <p className="pt-3 text-sm font-normal max-w-[45ch] text-pretty text-center">
              *This amount is a sample figure. We have not raised any money.
            </p>
          </div>

          <div className="text-black text-left prose md:prose-md lg:prose-lg w-full">
            <form className="flex flex-col gap-5">
              <h3 className="text-black text-center">
                Donate and Save the Planet Today
              </h3>
              <div>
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
                    text="Other"
                    onClick={() => setDonation("other")}
                    className={
                      donation === "other"
                        ? `!bg-green-white-200 scale-105`
                        : ""
                    }
                  />
                  <div />
                </div>
              </div>
              {donation === "other" ? (
                <div className="relative">
                  <input
                    type="number"
                    className="text-gray-900 placeholder:text-gray-700 placeholder:opacity-100 peer py-3 pe-0 ps-8 block w-full bg-transparent border-b-2 border-b-green-white-100 text-sm focus:border-t-transparent focus:border-x-transparent focus:ring-0 focus:outline-none disabled:opacity-50 disabled:pointer-events-none"
                    placeholder="Custom Donation Amount"
                    value={otherAmount || ""}
                    onChange={(event) => {
                      setOtherAmount(Number(event.target.value));
                    }}
                  />
                  <div className="absolute inset-y-0 start-0 flex items-center pointer-events-none ps-2 peer-disabled:opacity-50 peer-disabled:pointer-events-none">
                    <IconCurrencyDollar className="stroke-gray-800 w-5" />
                  </div>
                </div>
              ) : null}
              <button
                type="button"
                className="uppercase hover:-translate-y-1 hover:scale-110 transition ease-in-out delay-75 duration-200 my-4 hover:shadow-form rounded-md bg-racing-green-900 py-3 px-8 text-base font-semibold text-white outline-none"
                onClick={(event) => {
                  setTotalAmountPreviouslyRaised(totalAmountRaised);

                  if (donation === "other" && otherAmount) {
                    setTotalAmountRaised(totalAmountRaised + otherAmount);
                  } else if (donation && typeof donation === "number") {
                    setTotalAmountRaised(totalAmountRaised + donation);
                  } else {
                    console.log(donation, otherAmount);
                    toast.error("Please select a donation amount.");
                    return;
                  }

                  setDonation(undefined);
                  setOtherAmount(undefined);

                  event.preventDefault();

                  toast.error(
                    <p>
                      Current Unimplemented
                      <br />
                      Coming Soon
                    </p>,
                    {
                      iconTheme: {
                        primary: "#e1cb00",
                        secondary: "#fff",
                      },
                      icon: <IconAlertTriangleFilled color="#e1cb00" />,
                    }
                  );
                }}
              >
                Proceed to Payment
              </button>
            </form>
          </div>
        </div>
      </div>

      <Footer />

      <Toaster position="top-right" />
    </main>
  );
}
