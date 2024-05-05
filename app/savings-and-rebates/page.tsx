"use client";

import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import { ImgSection, NoImgSection } from "@/app/components/Section";

import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";
import VineOnDollar from "@/public/images/savings-and-rebates/vine-on-dollar.avif";

export default function SavingsAndRebates() {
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
          <Separator
            fill={true}
            fillColor={"text-green-white-200"}
            className="min-w-[1412px] w-full"
          />
        </div>
        <div className="h-8" />
        <div className="w-full pt-16 pb-20 sm:pt-20 sm:pb-24">
          <div className="mx-auto max-w-lg text-center prose prose-md">
            <h1 className="mb-5 text-4xl font-bold text-neutral-950/90 sm:text-5xl">
              Savings and Rebates
            </h1>
            <p className="mb-1 text-lg text-racing-green-950 font-semibold sm:text-xl">
              Save money and the planet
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
      </div>

      <Footer />
    </main>
  );
}
