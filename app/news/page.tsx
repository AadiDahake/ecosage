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
              News
            </h1>
            <p className="mb-1 text-lg text-racing-green-950 font-semibold sm:text-xl">
              
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 pt-8">
        
            

      </div>

      <Footer />
    </main>
  );
}
