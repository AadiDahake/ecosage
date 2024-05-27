"use client";

import Image from "next/image";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";

function NewsCard({
  imageUrl,
  date,
  title,
  description,
}: {
  imageUrl: string;
  date: string;
  title: string;
  description: string;
}) {
  return (
    <div className="overflow-hidden rounded-lg border-b-4 border-racing-green-700 bg-white transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
      <img
        src={imageUrl}
        alt="People"
        className="h-32 w-full object-cover sm:h-48 md:h-64"
      />
      <div className="p-4 md:p-6">
        <p className="mb-1 text-xs font-semibold leading-none text-racing-green-700">
          News
        </p>
        <h3 className="mb-2 text-xl font-semibold leading-tight sm:leading-normal">
          {title}
        </h3>
        <div className="flex items-center text-sm">
          <svg
            className="mr-2 opacity-75"
            xmlns="http://www.w3.org/2000/svg"
            version="1.1"
            id="Capa_1"
            x="0px"
            y="0px"
            width="12"
            height="12"
            viewBox="0 0 97.16 97.16"
            xmlSpace="preserve"
          >
            <path d="M48.58,0C21.793,0,0,21.793,0,48.58s21.793,48.58,48.58,48.58s48.58-21.793,48.58-48.58S75.367,0,48.58,0z M48.58,86.823    c-21.087,0-38.244-17.155-38.244-38.243S27.493,10.337,48.58,10.337S86.824,27.492,86.824,48.58S69.667,86.823,48.58,86.823z" />
            <path d="M73.898,47.08H52.066V20.83c0-2.209-1.791-4-4-4c-2.209,0-4,1.791-4,4v30.25c0,2.209,1.791,4,4,4h25.832    c2.209,0,4-1.791,4-4S76.107,47.08,73.898,47.08z" />
          </svg>
          <p className="leading-none">{date}</p>
        </div>
      </div>
    </div>
  );
}

export default function News() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Navbar />

      <div className="relative">
        <div className="absolute -z-10 size-full">
          <Image
            src={PlantInMoneyJar}
            alt="Plant in a jar full of money."
            className="size-full object-cover opacity-70"
            priority
          />
        </div>
        <div className="absolute bottom-0 z-20 flex h-4 w-full justify-center overflow-hidden text-[#eceee4]"></div>
        <div className="h-8" />
        <div className="w-full pb-20 pt-16 sm:pb-24 sm:pt-20">
          <div className="prose-md prose mx-auto max-w-lg text-center">
            <h1 className="mb-5 text-4xl font-bold text-neutral-950/90 sm:text-5xl">
              News
            </h1>
            <p className="mb-1 text-lg font-semibold text-racing-green-950 sm:text-xl"></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 p-8 md:grid-cols-2 lg:grid-cols-3">
        <NewsCard
          imageUrl="https://images.squarespace-cdn.com/content/v1/5b55d5d87c9327309faac7f1/1539189664186-0E890NXF7RNMOV24Q791/7.jpg"
          date="May 3, 2024"
          title="Community-Wide Environmental Retreat"
          description="retreat"
        />
        <NewsCard
          imageUrl="https://scwcontent.affino.com/AcuCustom/Sitename/DAM/009/specialreports-july_2017-_energy_-_Solar_settlement_Freiburg1.jpg"
          date="March 24, 2024"
          title="The Rise of Solar-Powered Cities"
          description="solarpowered-cities"
        />
        <NewsCard
          imageUrl="https://cdn.britannica.com/10/222610-138-F0268996/britannica-insights-Phil-the-Fixer-renewable-energy.jpg?w=800&h=450&c=crop"
          date="January 29, 2024"
          title="What is the Future of Wind Energy?"
          description="windmills"
        />
      </div>

      <Footer />
    </main>
  );
}
