"use client";

import Image from "next/image";
import Link from "next/link";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import { ImgSection, NoImgSection } from "@/app/components/Section";
import MapComponent from "@/app/savings-and-rebates/MapComponent";

import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";
import VineOnDollar from "@/public/images/savings-and-rebates/vine-on-dollar.avif";

export default function SavingsAndRebates() {
  // function updateStateIncentives() {
  //   var stateSelector = document.getElementById("state-selector");
  //   var allInfos = document.querySelectorAll(".state-info");
  //   allInfos.forEach((div) => (div.style.display = "none"));

  //   var selectedValue = stateSelector.value;
  //   var selectedInfoDiv = document.getElementById(
  //     "state-specific-info-" + selectedValue
  //   );
  //   if (selectedInfoDiv) {
  //     selectedInfoDiv.style.display = "block";
  //   } else {
  //     console.log("No div found for selected state.");
  //   }
  // }

  const statesRebateInfo = [
    { state: "Alabama", info: "" },
    { state: "Alaska", info: "" },
    { state: "American Samoa", info: "" },
    { state: "Arizona", info: "" },
    { state: "Arkansas", info: "" },
    { state: "California", info: "" },
    { state: "Colorado", info: "" },
    { state: "Connecticut", info: "" },
    { state: "Delaware", info: "" },
    { state: "District of Columbia", info: "" },
    { state: "Florida", info: "" },
    { state: "Georgia", info: "" },
    { state: "Hawaii", info: "" },
    { state: "Idaho", info: "" },
    { state: "Illinois", info: "" },
    { state: "Indiana", info: "" },
    { state: "Iowa", info: "" },
    { state: "Kansas", info: "" },
    { state: "Kentucky", info: "" },
    // {"state": "Louisiana", "info": ""},
    // {"state": "Maine", "info": ""},
    // {"state": "Maryland", "info": ""},
    // {"state": "Massachusetts", "info": ""},
    // {"state": "Michigan", "info": ""},
    // {"state": "Minnesota", "info": ""},
    // {"state": "Mississippi", "info": ""},
    // {"state": "Missouri", "info": ""},
    // {"state": "Montana", "info": ""},
    // {"state": "Nebraska", "info": ""},
    // {"state": "Nevada", "info": ""},
    // {"state": "New Hampshire", "info": ""},
    // {"state": "New Jersey", "info": ""},
    // {"state": "New Mexico", "info": ""},
    // {"state": "New York", "info": ""},
    // {"state": "North Carolina", "info": ""},
    // {"state": "North Dakota", "info": ""},
    // {"state": "Ohio", "info": ""},
    // {"state": "Oklahoma", "info": ""},
    // {"state": "Oregon", "info": ""},
    // {"state": "Pennsylvania", "info": ""},
    // {"state": "Rhode Island", "info": ""},
    // {"state": "South Carolina", "info": ""},
    // {"state": "South Dakota", "info": ""},
    // {"state": "Tennessee", "info": ""},
    // {"state": "Texas", "info": ""},
    // {"state": "Utah", "info": ""},
    // {"state": "Vermont", "info": ""},
    // {"state": "Virginia", "info": ""},
    // {"state": "Washington", "info": ""},
    // {"state": "West Virginia", "info": ""},
    // {"state": "Wisconsin", "info": ""},
    // {"state": "Wyoming", "info": ""},
  ];

  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <div className="relative">
        <div className="absolute w-full h-full -z-10">
          <Image
            src={PlantInMoneyJar}
            alt="Plant in a jar full of money."
            className="w-full h-full object-cover opacity-70"
            priority
          />
        </div>
        <div className="flex justify-center absolute bottom-0 z-[20] h-4 w-full overflow-hidden text-[#eceee4]">
        </div>
        <div className="h-8" />
        <div className="w-full pt-16 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-lg text-center prose prose-md">
            <h1 className="mb-5 text-4xl font-bold text-neutral-950/90 sm:text-5xl">
              Savings and Rebates
            </h1>
            <p className="mb-1 text-lg text-racing-green-950 font-semibold sm:text-xl">
              Save money and the planet.
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 pt-8">
        <NoImgSection
          title="Gov. Rebates"
          headline="Government Rebates and Incentives"
          description="The government offers a variety of rebates and incentives to encourage homeowners to adopt green practices and invest in renewable energy. These programs aim to make eco-friendly upgrades more affordable and accessible, helping homeowners reduce their carbon footprint and save money in the long run. By taking advantage of government rebates and incentives, homeowners can offset the cost of solar panel installation, energy-efficient appliances, and other green upgrades, making it easier to transition to a more sustainable lifestyle."
          id="gov-rebates"
          url="/savings-and-rebates#gov-rebates"
        />

        <div
          className="w-11/12 sm:w-3/4 mx-auto flex flex-col pb-5 gap-4"
          id="green-energy-initiatives"
        >
          <div className="-m-1.5 overflow-x-auto">
            <div className="p-1.5 min-w-full inline-block align-middle">
              <div className="border border-gray-700 rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-700">
                  <thead>
                    <tr className="divide-x divide-gray-700">
                      <th
                        scope="col"
                        className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                      >
                        Green Energy Initiative
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                      >
                        Description
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-3 text-start text-xs font-medium text-gray-500 uppercase"
                      >
                        Monetary Savings/Rebates
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-700 ">
                    <tr className="divide-x divide-gray-700">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        Solar Panels
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Install solar panels on your property to generate clean,
                        renewable energy and reduce electricity bills.
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Up to 30% federal tax credit on installation costs.
                        Potential savings of thousands of dollars annually on
                        electricity bills.
                      </td>
                    </tr>

                    <tr className="divide-x divide-gray-700">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        Energy-Efficient Appliances
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Upgrade to energy-efficient appliances such as
                        refrigerators, washing machines, and HVAC systems to
                        lower energy consumption.
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Rebates offered by utility companies or government
                        agencies. Long-term savings on energy bills due to
                        reduced electricity usage.
                      </td>
                    </tr>

                    <tr className="divide-x divide-gray-700">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        Electric Vehicle (EV) Purchase
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Switch to an electric vehicle to decrease fuel costs and
                        reduce carbon emissions.
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Federal tax credits of up to $7,500 for qualifying EV
                        purchases. Savings on fuel costs compared to traditional
                        gasoline vehicles.
                      </td>
                    </tr>

                    <tr className="divide-x divide-gray-700">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        Home Energy Audits
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Conduct a home energy audit to identify areas of energy
                        waste and implement cost-effective solutions.
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Some utility companies offer free or discounted energy
                        audits. Potential savings of hundreds of dollars
                        annually by improving energy efficiency.
                      </td>
                    </tr>

                    <tr className="divide-x divide-gray-700">
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">
                        Energy-Efficient Home Upgrades
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Invest in energy-efficient upgrades such as insulation,
                        windows, and smart thermostats to enhance energy
                        efficiency.
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        Rebates and incentives from utility companies or
                        government programs. Substantial long-term savings on
                        heating and cooling costs.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <Separator className="fill-racing-green-900" />

        <ImgSection
          title="Financing"
          headline="Financing Options and Loans"
          description={
            <>
              <p>
                There exist various financing options to promote green energy
                investments, such as green loans, leasing programs, or power
                purchase agreements (PPAs).
              </p>
              <ul className="marker:text-black">
                <li>
                  Green Loans: Access specialized loans designed for green
                  energy projects, offering favorable terms and interest rates
                  to support investments in renewable energy systems and
                  energy-efficient upgrades.
                </li>
                <li>
                  Leasing Programs: Participate in leasing programs where you
                  can lease solar panels or other renewable energy systems from
                  a provider, allowing you to enjoy the benefits of green energy
                  without the upfront costs of purchasing equipment.
                </li>
                <li>
                  Power Purchase Agreements (PPAs): Enter into agreements with
                  solar or wind energy providers to purchase electricity
                  generated by their systems at a predetermined rate, typically
                  lower than utility rates, providing immediate savings on
                  electricity bills without the need for upfront investment.
                </li>
              </ul>
            </>
          }
          image={VineOnDollar}
          imageAlt="A vine on a dollar bill."
          id="financing"
          url="/savings-and-rebates#financing"
        />

<Separator className="fill-racing-green-900" />

        <div
          className="flex flex-col justify-center px-[8%] mx-auto"
          id="state-info"
        >
          <Link
            href="/savings-and-rebates#state-info"
            className="uppercase text-racing-green-700 font-bold"
          >
            State Info
          </Link>
          <h3 className="text-3xl font-bold text-black pt-2 pb-3">
            Find Specific Opportunities in your State
          </h3>
          <div className="text-black prose max-w-none">
            <li>
              Any U.S. homeowner is eligible for the Federal Solar Tax Credit,
              worth 30% of their system purchase price. This tax credit applies
              to the total cost the solar energy system (labor and equipment).
            </li>
            <li>
              Investment Tax Credit (ITC) is when individuals can deduct a
              percentage of the cost of purchasing renewable energy systems or
              energy-efficient equipment from their taxes.
            </li>
            <li>
              Production Tax Credit (PTC) is when tax credit is provided for
              each unit of renewable energy produced over a certain period, so
              to encourage the production of clean energy.
            </li>
            <p>
              Below is an overview of state-specific incentives available.
              Select your state for more details.
            </p>
            <div className="flex flex-col items-center">
              <MapComponent />
            </div>
            {/* <div className="hs-dropdown [--trigger:hover] relative inline-flex">
              <button
                id="hs-dropdown-default"
                type="button"
                className="hs-dropdown-toggle py-3 px-4 inline-flex items-center gap-x-2 prose rounded-lg border border-racing-green-600 bg-racing-green-700 text-gray-100 shadow-sm hover:bg-racing-green-900 disabled:opacity-50 disabled:pointer-events-none dark:bg-neutral-900 dark:border-neutral-700 dark:text-white dark:hover:bg-neutral-800"
              >
                Select Your State
                <svg
                  className="hs-dropdown-open:rotate-180 size-4"
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>

              <div
                className="hs-dropdown-menu transition-[opacity,margin] duration hs-dropdown-open:opacity-100 opacity-0 hidden min-w-60 bg-white shadow-md rounded-lg p-2 mt-2 dark:bg-neutral-800 dark:border dark:border-neutral-700 dark:divide-neutral-700 after:h-4 after:absolute after:-bottom-4 after:start-0 after:w-full before:h-4 before:absolute before:-top-4 before:start-0 before:w-full"
                aria-labelledby="hs-dropdown-default"
              >
                {statesRebateInfo.map((stateInfo) => (
                  <a key={stateInfo.state}
                  className="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700"
                  href="#"
                >
                  {stateInfo.state}
                </a>))
                }
                <a
                  className="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700"
                  href="#"
                >
                  Newsletter
                </a>
                <a
                  className="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700"
                  href="#"
                >
                  Purchases
                </a>
                <a
                  className="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700"
                  href="#"
                >
                  Downloads
                </a>
                <a
                  className="flex items-center gap-x-3.5 py-2 px-3 rounded-lg text-sm text-gray-800 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 dark:text-neutral-400 dark:hover:bg-neutral-700 dark:hover:text-neutral-300 dark:focus:bg-neutral-700"
                  href="#"
                >
                  Team Account
                </a>
              </div>
            </div>

            {/* <select id="state-selector" onChange={updateStateIncentives}>
            <option value="">Select Your State</option>
            <option value="State1">California</option>
            <option value="State2">Texas</option>
            <option value="State3">New York</option>
            <option value="State4">Florida</option>
            <option value="State5">Illinois</option>

        </select>
            <div id="state-specific-info-State1" className="state-info hidden">
              <p>
                Offers Residential Renewable Energy Tax Credit for solar energy
                systems installed on residential properties. This credit can be
                up to 30% of the total system cost.
              </p>
              <p>
                Also offers Self-Generation Incentive Program (SGIP), which
                provides rebates for qualifying energy storage systems installed
                on residential and commercial properties.
              </p>
            </div>
            <div id="state-specific-info-State2" className="state-info hidden">
              <p>
                Offers Property Tax Exemption for Solar and Wind Energy Devices,
                which exempts the added value of solar or wind energy systems
                from property taxes.
              </p>
            </div>
            <div id="state-specific-info-State3" className="state-info hidden">
              <p>
                Offers the Residential Solar Tax Credit, which provides a tax
                credit of up to 25% of the eligible costs of a soler energy
                system, maxed out at $5,000.
              </p>
              <p>
                Offers the NY-Sun Initiative, which provides incentives for
                solar energy systems. These incentives vary depending on the
                size and type of system installed.
              </p>
            </div>
            <div id="state-specific-info-State4" className="state-info hidden">
              <p>
                Offers sales tax exemptions for solar energy systems installed
                on residental properties.
              </p>
            </div>
            <div id="state-specific-info-State5" className="state-info hidden">
              <p>
                Offers the Illinois Shines Program, which offers incentives for
                solar energy systems through Renewabble Energy Credits (RECs)
                and Solar Renewable Energy Credits (SRECs).
              </p>
              <p>
                {" "}
                This program provides financial incentives based on the amount
                of energy produced buy the system.
              </p>
            </div> */}
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
