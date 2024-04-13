import type { StaticImageData } from "next/image";
import Image from "next/image";

import { Fragment } from "react";
import { Tab } from "@headlessui/react";

export function ImgSection({
  title,
  headline,
  description,
  image,
  imageAlt = "image",
  direction = "left",
  id = "",
  url = "#",
}: {
  title: string;
  headline: string;
  description: string;
  image: string | StaticImageData;
  imageAlt?: string;
  direction?: "left" | "right";
  id?: string;
  url?: string;
}) {
  const textSection = (
    <div className="flex flex-col justify-center" id={id}>
      <a href={url} className="uppercase text-racing-green-700 font-bold">
        {title}
      </a>
      <h3 className="text-3xl font-bold text-black pt-2 pb-3">{headline}</h3>
      <p className="text-black prose prose-md w-[90%]">{description}</p>
    </div>
  );

  const imageSection = (
    <Image
      className="my-auto h-72 overflow-hidden rounded-xl border-4 border-racing-green-600 object-cover"
      src={image}
      alt={imageAlt}
    />
  );

  return (
    <div className="grid gap-8 sm:grid-cols-2 mx-[8%] my-12" id="why-go-green">
      {direction === "left" ? textSection : imageSection}
      {direction === "left" ? imageSection : textSection}
    </div>
  );
}

export function TabImgSection({
  title,
  headline,
  description,
  images,
  imageAlts,
  direction = "left",
  id = "",
  url = "#",
}: {
  title: string;
  headline: string;
  description: string;
  images: string[] | StaticImageData[];
  imageAlts: string[];
  direction?: "left" | "right";
  id?: string;
  url?: string;
}) {
  const textSection = (
    <div className="flex flex-col justify-center" id={id}>
      <a href={url} className="uppercase text-racing-green-700 font-bold">
        {title}
      </a>
      <h3 className="text-3xl font-bold text-black pt-2 pb-3">{headline}</h3>
      <p className="text-black prose prose-md w-[90%]">{description}</p>
    </div>
  );

  const imageSection = (
    <div>
      <Tab.Group>
        <Tab.Panels>
          {images.map((image, index) => (
            <Tab.Panel key={index}>
              <Image
                key={index}
                className="my-auto h-72 overflow-hidden rounded-t-xl border-4 border-racing-green-600 object-cover"
                src={image}
                alt={imageAlts[index]}
              />
            </Tab.Panel>
          ))}
        </Tab.Panels>
        <Tab.List className="w-full flex text-neutral-800 hover:text-neutral-900 justify-evenly bg-gradient-to-t from-racing-green-400/50 to-transparent rounded-md">
          {imageAlts.map((imageAlt, index) => (
            <Tab className="grow py-2 uppercase font-semibold focus:outline-none border-b-4 border-racing-green-600 *:ui-selected:border-black z-3" key={index}>{imageAlt}</Tab>
          ))}
        </Tab.List>
      </Tab.Group>
    </div>
  );

  return (
    <div className="grid gap-8 sm:grid-cols-2 mx-[8%] my-12" id="why-go-green">
      {direction === "left" ? textSection : imageSection}
      {direction === "left" ? imageSection : textSection}
    </div>
  );
}

export function NoImgSection({
  title,
  headline,
  description,
  id = "",
  url = "#",
}: {
  title: string;
  headline: string;
  description: string;
  id?: string;
  url?: string;
}) {
  return (
    <div className="flex flex-col justify-center px-[8%] mx-auto my-12" id={id}>
      <a href={url} className="uppercase text-racing-green-700 font-bold">
        {title}
      </a>
      <h3 className="text-3xl font-bold text-black">{headline}</h3>
      <p className="text-black prose prose-md">{description}</p>
    </div>
  );
}
