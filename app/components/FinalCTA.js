"use client";

import Image from "next/image";
import { Download, MessageCircle } from "lucide-react";

export default function FinalCTA() {
  const stars = Array.from({ length: 30 }, (_, i) => ({
    width: (i % 4) + 1,
    height: ((i * 2) % 4) + 1,
    top: `${(i * 13.3) % 100}%`,
    left: `${(i * 7.7) % 100}%`,
  }));

  return (
    <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center bg-gradient-to-b from-[#404EED] via-[#2C2F48] to-black overflow-hidden text-white font-[gg-sans]">
      {/* === Star Field === */}
      <div className="absolute inset-0 pointer-events-none">
        {stars.map((star, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full opacity-30 animate-twinkle"
            style={{
              width: `${star.width}px`,
              height: `${star.height}px`,
              top: star.top,
              left: star.left,
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* === Text === */}
      <h2 className="text-3xl md:text-5xl font-extrabold mb-6 drop-shadow-lg animate-fade-in-up">
        YOU CAN&apos;T SCROLL ANYMORE.
        <br />
        BETTER GO CHAT.
      </h2>

      {/* === Buttons === */}
      <div className="flex flex-col sm:flex-row gap-4 mb-20 animate-fade-in-up delay-200">
      <aside className="absolute to-10 left-1/2 transform -translate-x-1/2 flex flex-col sm:flex-row items-center gap-4 z-20">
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
      </div>

      {/* === Footer Scene === */}
      <div className="relative w-full mt-auto">
        {/* Footer Background */}
        <div className="relative z-10">
          <Image
            src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/675005dc03927e9683fcaaee_Footer.webp"
            alt="Footer Background"
            width={1000}
            height={1000}
            priority
            className="w-full object-cover opacity-95"
          />
        </div>

        {/* === Wumpus Layers === */}
        <div className="absolute inset-0 flex items-end justify-center pointer-events-none">
          {/* Legs */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-0 overflow-hidden h-[40px]">
            <Image
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6729dc6215aff5ed59997842_Wumpus%C2%A0%E2%80%94%20%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F.webp"
              alt="Wumpus Legs"
              width={174}
              height={174}
              className="object-cover translate-y-[134px]"
            />
          </div>

          {/* Body */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-20 overflow-hidden h-[134px]">
            <Image
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6729dc6215aff5ed59997842_Wumpus%C2%A0%E2%80%94%20%D0%BA%D0%BE%D0%BF%D0%B8%D1%8F.webp"
              alt="Main Wumpus"
              width={180}
              height={180}
              className="object-cover"
            />
          </div>

          {/* Floating Leaf */}
          <div className="absolute bottom-[160px] left-1/2 z-30 -translate-x-1/2 animate-leaf-float">
            <Image
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/6729dcb95107159dc7e52855_Wumpus.webp"
              alt="Wumpus Leaf"
              width={374}
              height={274}
              className="block max-w-[80vw] md:max-w-[374px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
