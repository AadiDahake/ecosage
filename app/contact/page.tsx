"use client";

import ExportedImage from "next-image-export-optimizer";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import PlantInMoneyJar from "@/public/images/savings-and-rebates/plant-in-money-jar.jpg";

export default function Contact() {
  return (
    <main className="flex min-h-screen w-full flex-col">
      <Navbar currentPage="Contact" />

      <div className="relative">
        <div className="absolute -z-10 size-full">
          <ExportedImage
            src={PlantInMoneyJar}
            alt="Plant in a jar full of money."
            className="size-full object-cover opacity-70"
            priority
          />
        </div>
        <div className="w-full ~sm/md:~pt-24/28 ~sm/md:~pb-16/24">
          <div className="prose mx-auto max-w-lg text-center">
            <h1 className="mb-5 font-bold text-racing-green-900 ~sm/md:~text-4xl/5xl">
              Contact
            </h1>
            <p className="mt-1 font-semibold text-racing-green-900 ~sm/md:~text-lg/xl">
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
                />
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
