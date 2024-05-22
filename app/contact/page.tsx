"use client";

import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import { ImgSection, NoImgSection } from "@/app/components/Section";

import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";
import VineOnDollar from "@/public/images/savings-and-rebates/vine-on-dollar.avif";

export default function Contact() {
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
Contact            </h1>
            <p className="mb-1 text-lg text-racing-green-950 font-semibold sm:text-xl">
              Reach out with any questions or concerns
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 pt-8">
      <div class="flex items-center justify-center p-12">

        <div class="mx-auto w-full max-w-[550px]">
            <form>
            <div class="mb-5">
                <label
                for="name"
                class="mb-3 block text-base font-medium text-racing-green-900"
                >
                Full Name
                </label>
                <input
                type="text"
                name="name"
                id="name"
                placeholder="Full Name"
                class="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-green focus:shadow-md"
                />
            </div>
            <div class="mb-5">
                <label
                for="email"
                class="mb-3 block text-base font-medium text-racing-green-900"
                >
                Email Address
                </label>
                <input
                type="email"
                name="email"
                id="email"
                placeholder="example@domain.com"
                class="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-green focus:shadow-md"
                />
            </div>
            <div class="mb-5">
                <label
                for="subject"
                class="mb-3 block text-base font-medium text-racing-green-900"
                >
                Subject
                </label>
                <input
                type="text"
                name="subject"
                id="subject"
                placeholder="Enter your subject"
                class="w-full rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-green focus:shadow-md"
                />
            </div>
            <div class="mb-5">
                <label
                for="message"
                class="mb-3 block text-base font-medium text-racing-green-900"
                >
                Message
                </label>
                <textarea
                rows="4"
                name="message"
                id="message"
                placeholder="Type your message"
                class="w-full resize-none rounded-md border border-[#e0e0e0] bg-white py-3 px-6 text-base font-medium text-[#6B7280] outline-none focus:border-green focus:shadow-md"
                ></textarea>
            </div>
            <div>
                <button
                class="hover:shadow-form rounded-md bg-racing-green-900 py-3 px-8 text-base font-semibold text-white outline-none"
                >
                Submit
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
