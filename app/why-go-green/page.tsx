import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";

import Placeholder from "@/public/placeholder.jpg";

export default function WhyGoGreen() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <div className="relative">
        <div className="absolute w-full h-full -z-10">
          <Image
            src={Placeholder}
            alt="Placeholder"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="w-full py-16 sm:py-20">
          <div className="mx-auto max-w-lg space-y-6 text-center sm:space-y-8">
            <h1 className="text-4xl font-bold text-white sm:text-5xl">
              Why go green?
            </h1>
            <p className="text-lg text-white sm:text-xl">
            Preserve the planet for future generations.
            </p>
          </div>
        </div>
      </div>

      <Separator />

      <Footer />
    </main>
  );
}
