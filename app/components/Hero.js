"use client";

import Image from "next/image";
import { Download } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden text-white min-h-screen flex flex-col lg:flex-row items-center bg-blue-900 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/673df7fbe95a8e90a7571751_D-bg.png')",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 -z-10"></div>

      {/* Animated Stars */}
      <div className="absolute inset-0 -z-0">
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66349b219b15d5875c1e47bf_Property%201%3Dstar_lg.svg"
          alt="Star Large"
          className="absolute top-20 left-16 animate-floatStar w-6 h-6"
        />
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66349b219b15d5875c1e47bf_Property%201%3Dstar_lg.svg"
          alt="Star Medium"
          className="absolute top-1/4 right-16 animate-floatStar w-4 h-4"
        />
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66349b219b15d5875c1e47bf_Property%201%3Dstar_lg.svg"
          alt="Star Small"
          className="absolute bottom-20 left-1/4 animate-floatStar w-3 h-3"
        />
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66349b219b15d5875c1e47bf_Property%201%3Dstar_lg.svg"
          alt="Star Small"
          className="absolute bottom-1/4 right-1/3 animate-floatStar w-3 h-3"
        />
      </div>

      {/* Crown */}
      <div className="absolute top-10 left-1/3 w-40 h-40 animate-float-slow -translate-x-1/2 -translate-y-1/">
        <Image
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/67289e5f46184d64b999a971_Set%201%2010.webp"
          alt="Crown"
          fill
          className="object-contain drop-shadow-lg"
        />
      </div>

      {/* Left Text */}
      <div className="w-full lg:w-1/2 px-8 md:px-16 lg:px-24 flex flex-col justify-center z-10 text-center lg:text-left mt-12 lg:mt-0">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          Group Chat That’s All Fun &amp; Games
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-lg mx-auto lg:mx-0">
          Discord is great for playing games and chilling with friends, or even
          building a worldwide community. Customize your own space to talk,
          play, and hang out.
        </p>
      </div>

      {/* Right Illustration */}
      <div className="hidden lg:flex w-1/2 justify-center relative z-10">
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6841ca4c5468891aedebb224_homepage-hero-mobile-858x803.webp"
          alt="Discord Monitor"
          className="w-[520px]"
        />
      </div>

      {/* Mobile Illustration */}
      <div className="lg:hidden mt-10 mb-6 flex justify-center relative w-full z-10">
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6841ca4c5468891aedebb224_homepage-hero-mobile-858x803.webp"
          alt="Discord Monitor"
          className="w-[70%] max-w-[320px]"
        />
      </div>

      {/* Landing CTA Buttons at bottom center */}
      <aside className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row items-center gap-4 z-20">
        {/* Download for Linux */}
        <button className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-md text-lg font-semibold hover:opacity-90 transition">
          <Download size={20} />
          Download for Linux
        </button>

        {/* Open Discord in Browser */}
        <button className="flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-md text-lg font-semibold hover:opacity-90 transition">
          Open Discord in your browser
        </button>
      </aside>
    </section>
  );
}
