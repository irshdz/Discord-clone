"use client";

import { useEffect } from "react";
import Head from "next/head";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import LineAnimation from "./components/LineAnimation";
import WebFontLoader from "./components/WebFontLoader";




export default function HomePage() {
  return (
    <>
      <WebFontLoader /> {/* Load fonts */}
      <Hero />          {/* Your hero section */}
 

      <Navbar />
     
      <LineAnimation />
      <Features />
      <LineAnimation />
      <FinalCTA />

      <Footer />
     
    
      
    </>
  );
}
