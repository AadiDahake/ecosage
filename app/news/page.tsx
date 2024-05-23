"use client";

import Image from "next/image";
import Link from "next/link";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import { ImgSection, NoImgSection } from "@/app/components/Section";

import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";

function NewsCard({ imageUrl, date, title, description }: { imageUrl: string; date: string; title: string; description: string; }) {
  return (
    <div className="hover:-translate-y-1 hover:scale-105 transition ease-in-out delay-150 duration-300 rounded-lg bg-white overflow-hidden border-b-4 border-racing-green-700">
      <img
        src={imageUrl}
        alt="People"
        className="w-full object-cover h-32 sm:h-48 md:h-64"
      />
      <div className="p-4 md:p-6">
        <p className="text-racing-green-700 font-semibold text-xs mb-1 leading-none">
          News
        </p>
        <h3 className="font-semibold mb-2 text-xl leading-tight sm:leading-normal">
          { title }
        </h3>
        <div className="text-sm flex items-center">
          <svg
            className="opacity-75 mr-2"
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
          <p className="leading-none">{ date }</p>
        </div>
      </div>
    </div>
  );
}

export default function News() {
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
              News
            </h1>
            <p className="mb-1 text-lg text-racing-green-950 font-semibold sm:text-xl"></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 p-8">
        <NewsCard imageUrl="https://images.squarespace-cdn.com/content/v1/5b55d5d87c9327309faac7f1/1539189664186-0E890NXF7RNMOV24Q791/7.jpg" date="May 3, 2024" title="Community-Wide Environmental Retreat" description="retreat" />
        <NewsCard imageUrl="https://scwcontent.affino.com/AcuCustom/Sitename/DAM/009/specialreports-july_2017-_energy_-_Solar_settlement_Freiburg1.jpg" date="March 24, 2024" title="The Rise of Solar-Powered Cities" description="solarpowered-cities" />
        <NewsCard imageUrl="https://cdn.britannica.com/10/222610-138-F0268996/britannica-insights-Phil-the-Fixer-renewable-energy.jpg?w=800&h=450&c=crop" date="January 29, 2024" title="What is the Future of Wind Energy?" description="windmills" />
      </div>

      <Footer />
    </main>
  );
}
