"use client";

import Image from "next/image";

import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import Separator from "../components/Separator";
import {
  ImgSection,
  NoImgSection,
  TabImgSection,
} from "@/app/components/Section";


export default function CarbonFootprintCalculator() {
  return (
    <main className="flex flex-col min-h-screen w-full">
      <Navbar />

      <table style={{overflow: "hidden"}}border={0} cellSpacing={0} cellPadding={0} id="hold_my_iframe">
        <iframe scrolling="no" style={{ width: "99.2vw", height: "97.5vh", paddingTop: "4.2rem", overflow: "hidden" }} src="https://www.footprintcalculator.org/home/en" frameBorder="0"></iframe>
      </table>
      <Footer />
    </main>
  );
}
