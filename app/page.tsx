import type { StaticImageData } from "next/image";
import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "@/app/components/Separator";

import Globe from "@/public/globe.jpg";
import PlantMoney from "@/public/plant-money.png";
import GlobeHands from "@/public/globe-hands.png";
import HomePageBackground from "@/public/home-page-background.png";

function Section({
  title,
  headline,
  description,
  image,
  imageAlt = "image",
  direction = "left",
  id = "",
}: {
  title: string;
  headline: string;
  description: string;
  image: string | StaticImageData;
  imageAlt?: string;
  direction?: "left" | "right";
  id?: string;
}) {
  const textSection = (
    <div className="flex flex-col justify-center" id={id}>
      <a href="/#why-go-green" className="text-racing-green-700 font-bold">
        {title}
      </a>
      <h3 className="text-3xl font-bold text-black">{headline}</h3>
      <p className="text-black w-3/4">{description}</p>
    </div>
  );

  const imageSection = (
    <Image
      className="h-72 overflow-hidden rounded-xl border-4 border-racing-green-600 object-cover"
      src={image}
      alt="Image"
    />
  );

  return (
    <div className="grid gap-8 sm:grid-cols-2 mx-[8%] my-12" id="why-go-green">
      {direction === "left" ? textSection : imageSection}
      {direction === "left" ? imageSection : textSection}
    </div>
  );
}

export default function Home() {
  return (
    // TODO: fix spacing for "sections"
    // TODO: fix mobile
    <main className="flex flex-col min-h-screen w-full">
      <div className="flex flex-col min-h-screen w-screen">
        <Navbar />
        <div className="relative flex justify-end grow w-full">
          <div className="text-racing-green-900 mx-auto w-full text-center md:text-left md:pl-[3%] md:pt-20 mt-12 z-[10] absolute left-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Transition <br /> to Green Energy
            </h1>
            <div className="flex flex-row gap-8">
              <button
                type="button"
                className="my-7 px-4 inline-flex items-center gap-x-2 text-sm font-semibold rounded-lg border border-racing-green-900 text-racing-green-900 hover:border-blue-600 hover:text-blue-600 disabled:opacity-50 disabled:pointer-events-none dark:hover:text-blue-500 dark:hover:border-blue-600"
              >
                Learn more
              </button>
              <h2 className="text-lg md:text-xl lg:text-xl pt-5">
                {"Don't"} be part of the part of the problem.
                <br />
                Be part of the solution.
                <br />
                Take action today.
              </h2>
            </div>
          </div>

          <Image
            src={HomePageBackground}
            alt="Home Page Background Depicting Turbines and Greenery"
            className="object-cover object-right-bottom w-full z-[1]"
          />
        </div>
      </div>

      <div className="flex flex-col">
        <Section
          title="Why Go Green"
          headline="Preserve the planet for future generations."
          description="Implementing green practices in homes is crucial for mitigating the adverse impacts of fossil fuels on the environment. By transitioning to renewable energy sources and adopting eco-friendly practices, homeowners can significantly reduce their carbon footprint and contribute to the global effort to combat climate change."
          image={Globe}
          id="why-go-green"
        />

        <Separator />

        <Section
          title="Savings and Rebates"
          headline="xxx"
          description="Implementing green practices in homes not only benefits the environment but also offers substantial savings and potential tax incentives for homeowners. By investing in energy-efficient appliances, insulation, and renewable energy systems, homeowners can benefit financially due to lower utility bills, rebates, tax credits, and incentives offered by the government, and the increased resale value of homes."
          image={PlantMoney}
          id="savings-and-rebates"
          direction="right"
        />

        <Separator />

        <Section
          title="Reduce Your Impact"
          headline="xxx"
          description="Reducing your environmental impact is crucial for safeguarding our planet's health and sustainability. By adopting green practices in your energy consumption, you can play a vital role in mitigating climate change and preserving natural resources. Start by understanding the cleanliness of your energy use and exploring cleaner energy options such as renewables like solar and wind energy."
          image={GlobeHands}
          id="reduce-your-impact"
        />

        <Separator />

        <Section
          title="Clean Energy Programs"
          headline="xxx"
          description="Clean energy programs offer invaluable assistance to homeowners seeking to embrace eco-friendly practices and reduce their environmental footprint. These programs encompass a range of areas, including renewable energy, energy efficiency, waste management, transportation, and more. By participating in these programs, homeowners can access resources, incentives, and guidance to transition towards sustainable practices and contribute to a greener future."
          image={PlantMoney} //chng
          id="clean-energy-programs"
          direction="right"
        />
      </div>

      <Footer />
    </main>
  );
}
