"use client";

import { Tab } from "@headlessui/react";
import type { StaticImageData } from "next/image";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";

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
  description: string | React.JSX.Element;
  image: string | StaticImageData;
  imageAlt?: string;
  direction?: "left" | "right";
  id?: string;
  url?: string;
}) {
  const textSection = (
    <div className="flex flex-col justify-center" id={id}>
      <Link
        href={url}
        className="pb-3 pt-2 text-3xl font-bold text-racing-green-950 hover:text-racing-green-700"
      >
        {headline}
      </Link>
      {/* <hr className=""></hr> */}
      {typeof description === "string" ? (
        <p className="prose-md prose w-[90%] text-black">{description}</p>
      ) : (
        <div className="prose-md prose w-[90%] text-black">{description}</div>
      )}
    </div>
  );

  const ref = useRef(null);
  const isVisible = useIsVisible(ref);

  const imageSection = (
    <div className="flex justify-center">
      <Image
        className={`transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105 ${
          isVisible ? "opacity-100" : "opacity-0"
        } my-auto h-72 w-full overflow-hidden rounded-xl border-4 border-racing-green-600 object-cover`}
        ref={ref}
        src={image}
        alt={imageAlt}
        priority
      />
    </div>
  );

  return (
    <div id={id}>
      <div className="mx-[8%] my-12 grid gap-8 sm:hidden">
        {textSection}
        {imageSection}
      </div>
      <div
        className={`hidden grid-cols-2 sm:grid ${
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
      <Link href={url} className="font-bold uppercase text-racing-green-700">
        {title}
      </Link>
      <h3 className="pb-3 pt-2 text-3xl font-bold text-black">{headline}</h3>
      <p className="prose-md prose w-[90%] text-black">{description}</p>
    </div>
  );

  const ref = useRef(null);
  const isVisible = useIsVisible(ref);

  const imageSection = (
    <div className="my-auto transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-105">
      <Tab.Group>
        <Tab.Panels>
          {images.map((image, index) => (
            <Tab.Panel key={index}>
              <Image
                key={index}
                ref={ref}
                className={`transition-opacity duration-700 ease-in ${
                  isVisible ? "opacity-100" : "opacity-0"
                } my-auto h-72 overflow-hidden rounded-t-xl border-4 border-racing-green-600 object-cover`}
                src={image}
                alt={imageAlts[index]}
                priority
              />
            </Tab.Panel>
          ))}
        </Tab.Panels>
        <Tab.List className="flex w-full justify-evenly overflow-hidden rounded-lg text-neutral-800 hover:text-neutral-900">
          {imageAlts.map((imageAlt, index) => (
            <Tab
              className={`
                z-3 grow
                border-b-4 border-racing-green-500/75 bg-gradient-to-t from-racing-green-400/30
                to-racing-green-400/0
                py-2 font-semibold uppercase text-racing-green-800
                hover:border-racing-green-500 hover:text-racing-green-900 focus:outline-none
                ui-selected:border-racing-green-700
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
      <div className="mx-[8%] my-12 grid gap-8 sm:hidden">
        {textSection}
        {imageSection}
      </div>
      <div className="mx-[8%] my-12 hidden grid-cols-2 gap-8 sm:grid">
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
  description: string | React.JSX.Element;
  id?: string;
  url?: string;
}) {
  return (
    <div className="mx-auto flex flex-col justify-center px-[8%]" id={id}>
      <Link href={url} className="font-bold uppercase text-racing-green-700">
        {title}
      </Link>
      <h3 className="pb-3 pt-2 text-3xl font-bold text-black">{headline}</h3>
      {typeof description === "string" ? (
        <p className="prose-md prose text-black">{description}</p>
      ) : (
        <div className="prose-md prose text-black">{description}</div>
      )}
    </div>
  );
}
