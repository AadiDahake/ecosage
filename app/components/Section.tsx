"use client";

import type { StaticImageData } from "next/image";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";

import { Tab } from "@headlessui/react";
import Link from "next/link";

export function useIsVisible(ref: React.MutableRefObject<any>) {
  const [isIntersecting, setIntersecting] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setIntersecting(entry.isIntersecting);
    });

    observer.observe(ref.current);
    return () => {
      observer.disconnect();
    };
  }, [ref]);

  return isIntersecting;
}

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
  description: string | JSX.Element;
  image: string | StaticImageData;
  imageAlt?: string;
  direction?: "left" | "right";
  id?: string;
  url?: string;
}) {
  const textSection = (
    <div className="flex flex-col justify-center" id={id}>
      {/* <Link href={url} className="uppercase text-racing-green-700 font-bold">
        {title}
      </Link> */}
      <Link
        href={url}
        className="text-3xl font-bold text-racing-green-950 hover:text-racing-green-700 pt-2 pb-3"
      >
        {headline}
      </Link>
      {/* <hr className=""></hr> */}
      {typeof description === "string" ? (
        <p className="text-black prose prose-md w-[90%]">{description}</p>
      ) : (
        <div className="text-black prose prose-md w-[90%]">{description}</div>
      )}
    </div>
  );

  const ref = useRef(null);
  const isVisible = useIsVisible(ref);

  const imageSection = (
    <div className="flex justify-center">
      <Image
        className={`hover:-translate-y-1 hover:scale-105 transition ease-in-out delay-150 duration-300 ${
          isVisible ? "opacity-100" : "opacity-0"
        } w-full my-auto h-72 overflow-hidden rounded-xl border-4 border-racing-green-600 object-cover`}
        ref={ref}
        src={image}
        alt={imageAlt}
        priority
      />
    </div>
  );

  return (
    <div id={id}>
      <div className="grid gap-8 sm:hidden mx-[8%] my-12">
        {textSection}
        {imageSection}
      </div>
      <div
        className={`hidden sm:grid grid-cols-2 ${
          direction === "left" ? "gap-8" : "gap-8 xl:gap-10 2xl:gap-12"
        } mx-[8%] my-12`}
      >
        {direction === "left" ? textSection : imageSection}
        {direction === "left" ? imageSection : textSection}
      </div>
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
      <Link href={url} className="uppercase text-racing-green-700 font-bold">
        {title}
      </Link>
      <h3 className="text-3xl font-bold text-black pt-2 pb-3">{headline}</h3>
      <p className="text-black prose prose-md w-[90%]">{description}</p>
    </div>
  );

  const ref = useRef(null);
  const isVisible = useIsVisible(ref);

  const imageSection = (
    <div className="my-auto hover:-translate-y-1 hover:scale-105 transition ease-in-out delay-150 duration-300">
      <Tab.Group>
        <Tab.Panels>
          {images.map((image, index) => (
            <Tab.Panel key={index}>
              <Image
                key={index}
                ref={ref}
                className={`transition-opacity ease-in duration-700 ${
                  isVisible ? "opacity-100" : "opacity-0"
                } my-auto h-72 overflow-hidden rounded-t-xl border-4 border-racing-green-600 object-cover`}
                src={image}
                alt={imageAlts[index]}
                priority
              />
            </Tab.Panel>
          ))}
        </Tab.Panels>
        <Tab.List className="w-full flex text-neutral-800 hover:text-neutral-900 justify-evenly rounded-lg overflow-hidden">
          {imageAlts.map((imageAlt, index) => (
            <Tab
              className={`
                grow py-2
                uppercase font-semibold text-racing-green-800 hover:text-racing-green-900
                focus:outline-none
                border-b-4 border-racing-green-500/75 hover:border-racing-green-500 ui-selected:border-racing-green-700
                bg-gradient-to-t from-racing-green-400/30 to-racing-green-400/0
                z-3
              `}
              key={index}
            >
              {imageAlt}
            </Tab>
          ))}
        </Tab.List>
      </Tab.Group>
    </div>
  );

  return (
    <div id={id}>
      <div className="grid gap-8 sm:hidden mx-[8%] my-12">
        {textSection}
        {imageSection}
      </div>
      <div className="hidden sm:grid gap-8 grid-cols-2 mx-[8%] my-12">
        {direction === "left" ? textSection : imageSection}
        {direction === "left" ? imageSection : textSection}
      </div>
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
  description: string | JSX.Element;
  id?: string;
  url?: string;
}) {
  return (
    <div className="flex flex-col justify-center px-[8%] mx-auto" id={id}>
      <Link href={url} className="uppercase text-racing-green-700 font-bold">
        {title}
      </Link>
      <h3 className="text-3xl font-bold text-black pt-2 pb-3">{headline}</h3>
      {typeof description === "string" ? (
        <p className="text-black prose prose-md">{description}</p>
      ) : (
        <div className="text-black prose prose-md">{description}</div>
      )}
    </div>
  );
}
