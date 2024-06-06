"use client";

import {
  IconAlertTriangleFilled,
  IconCurrencyDollar,
} from "@tabler/icons-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import CountUp from "react-countup";
import toast, { Toaster } from "react-hot-toast";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import { ImgSection } from "@/app/components/Section";
import Separator from "@/app/components/Separator";
import ChargedPluggedIntoGlobe from "@/public/images/home/charger-plugged-into-globe.jpg";
import PlantInJar from "@/public/images/home/plant-in-money.jpg";
import PlantsBehindCoinStacks from "@/public/images/home/plants-behind-coin-stacks.png";

function DonationButton({
  text,
  className,
  ...props
}: {
  text?: string;
  className?: string;
} & React.HTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={`min-w-[calc(33%-1.25em)] rounded-3xl bg-white py-6 text-center text-sm font-medium text-gray-800 shadow-md transition delay-75 duration-200 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-gray-50 ${className}`}
      {...props}
    >
      {text}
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
  }, []);

  return (
    <main className="flex min-h-screen w-full flex-col">
      <div className="flex min-h-screen w-full flex-col">
        <Navbar />
        <div className="relative flex w-full grow justify-end bg-green-white-200">
          <div className="absolute left-0 z-10 mx-[2%] flex h-full w-[96%] flex-col items-center justify-center pt-0 text-center text-racing-green-900 md:mx-[5%] md:w-[90%] md:items-start md:justify-start md:pt-32 md:text-left">
            <h1 className="font-extrabold ~sm/2xl:~text-5xl/7xl">
              Transition <br /> to Green Energy
            </h1>
            <div className="mx-auto flex flex-col-reverse ~sm/2xl:~gap-2/8 md:mx-0 md:flex-row">
              <Link
                type="button"
                role="button"
                href="/#be-part-of-the-solution"
                className="mx-auto my-0 inline-flex items-center rounded-lg border-2 border-racing-green-900 bg-racing-green-700/10 p-4 text-sm font-semibold text-racing-green-900 hover:border-racing-green-700 hover:text-racing-green-700 md:mx-0 md:my-7 md:py-0"
              >
                Learn more
              </Link>
              <h2 className="pt-5 text-lg font-medium md:text-xl lg:text-xl">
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
              <path d="m4494.9 1064.8-23.738.134-11.54 659.97 44.34-4.306z" />
              <path d="M4482.6 1073.2a23.535 24.571 0 0 1-23.678-24.321 23.535 24.571 0 0 1 23.2-24.818 23.535 24.571 0 0 1 23.866 24.12 23.535 24.571 0 0 1-23.006 25.014" />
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
          className="m-5 flex max-w-none flex-col items-center justify-center rounded-lg bg-green-white-300 p-7 px-[8%] text-center sm:max-w-[80%] md:max-w-[70%] lg:max-w-[65%]"
          id="donate"
        >
          <h3 className="pb-3 pt-2 text-3xl font-bold text-black">
            Donate to the Climate Defense Fund
          </h3>

          <p className="pb-5 pt-3 text-black">
            We use donations to run and take on all of the important projects we
            do. Your consideration of a donation would be greatly appreciated!
          </p>

          <div className="text-center text-2xl font-semibold">
            <p className="pb-1">So far, {"we've"} raised</p>
            <CountUp
              start={totalAmountPreviouslyRaised}
              end={totalAmountRaised}
              prefix="$"
              suffix="*"
              enableScrollSpy={true}
              className="text-3xl font-bold"
            />
            <p className="max-w-[45ch] text-pretty pt-3 text-center text-sm font-normal">
              *This amount is a sample figure. We have not raised any money.
            </p>
          </div>

          <div className="md:prose-md prose w-full text-left text-black lg:prose-lg">
            <form className="flex flex-col gap-5">
              <h3 className="text-center text-black">
                Donate and Save the Planet Today
              </h3>
              <div>
                <div className="mx-4 flex flex-wrap justify-center gap-5 text-center">
                  {[5, 10, 20, 30, 50, 100, "Other"].map((text) => (
                    <DonationButton
                      key={text}
                      text={typeof text === "number" ? `$${text}` : text}
                      onClick={() =>
                        setDonation(
                          text === "Other"
                            ? "other"
                            : typeof text === "number"
                              ? text
                              : 0,
                        )
                      }
                      className={
                        donation === text ? `scale-105 !bg-green-white-200` : ""
                      }
                    />
                  ))}
                </div>
              </div>
              {donation === "other" ? (
                <div className="relative">
                  <input
                    type="number"
                    className="peer block w-full border-b-2 border-b-green-white-100 bg-transparent py-3 pe-0 ps-8 text-sm text-gray-900 placeholder:text-gray-700 placeholder:opacity-100 focus:border-x-transparent focus:border-t-transparent focus:outline-none focus:ring-0 disabled:pointer-events-none disabled:opacity-50"
                    placeholder="Custom Donation Amount"
                    value={otherAmount || ""}
                    onChange={(event) => {
                      setOtherAmount(Number(event.target.value));
                    }}
                  />
                  <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-2 peer-disabled:pointer-events-none peer-disabled:opacity-50">
                    <IconCurrencyDollar className="w-5 stroke-gray-800" />
                  </div>
                </div>
              ) : null}
              <button
                type="button"
                className="hover:shadow-form my-4 rounded-md bg-racing-green-900 px-8 py-3 text-base font-semibold uppercase text-white outline-none transition delay-75 duration-200 ease-in-out hover:-translate-y-1 hover:scale-110"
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
                    },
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
