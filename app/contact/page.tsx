"use client";

import Image from "next/image";

import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";

export default function Contact() {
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
              Contact{" "}
            </h1>
            <p className="mb-1 text-lg font-semibold text-racing-green-950 sm:text-xl">
              Reach out with any questions or concerns
            </p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8 pt-8">
        <div className="flex items-center justify-center p-12">
          <div className="mx-auto w-full max-w-[550px]">
            <form>
              <div className="mb-5">
                <label
                  htmlFor="name"
                  className="mb-3 block text-base font-medium text-racing-green-900"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  className="focus:border-green w-full rounded-md border border-[#e0e0e0] bg-white px-6 py-3 text-base font-medium text-[#6B7280] outline-none focus:shadow-md"
                />
              </div>
              <div className="mb-5">
                <label
                  htmlFor="email"
                  className="mb-3 block text-base font-medium text-racing-green-900"
                >
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="example@domain.com"
                  className="focus:border-green w-full rounded-md border border-[#e0e0e0] bg-white px-6 py-3 text-base font-medium text-[#6B7280] outline-none focus:shadow-md"
                />
              </div>
              <div className="mb-5">
                <label
                  htmlFor="subject"
                  className="mb-3 block text-base font-medium text-racing-green-900"
                >
                  Subject
                </label>
                <input
                  type="text"
                  name="subject"
                  id="subject"
                  placeholder="Enter your subject"
                  className="focus:border-green w-full rounded-md border border-[#e0e0e0] bg-white px-6 py-3 text-base font-medium text-[#6B7280] outline-none focus:shadow-md"
                />
              </div>
              <div className="mb-5">
                <label
                  htmlFor="message"
                  className="mb-3 block text-base font-medium text-racing-green-900"
                >
                  Message
                </label>
                <textarea
                  rows={4}
                  name="message"
                  id="message"
                  placeholder="Type your message"
                  className="focus:border-green w-full resize-none rounded-md border border-[#e0e0e0] bg-white px-6 py-3 text-base font-medium text-[#6B7280] outline-none focus:shadow-md"
                ></textarea>
              </div>
              <div>
                <button className="hover:shadow-form rounded-md bg-racing-green-900 px-8 py-3 text-base font-semibold text-white outline-none">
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
