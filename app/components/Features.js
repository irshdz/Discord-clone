"use client";
import { Download } from "lucide-react";


/* ---------- Inline Player Component ---------- */
function Player({ src, className }) {
  return (
    <video
      src={src}
      autoPlay
      loop
      muted
      playsInline
      className={`rounded-2xl shadow-xl ${className}`}
    />
  );
}

{/* ---------- Animated Stars in Front ---------- */}
<div className="absolute inset-0 -z-0">
  {/* Star 1: moved slightly down and to the left */}
  <img
    src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66349b219b15d5875c1e47bf_Property%201%3Dstar_lg.svg"
    alt="Star Large"
    className="absolute top-20 left-16 animate-floatStar w-6 h-6"
  />

  {/* Star 2: moved slightly up and to the right */}
  <img
    src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66349b219b15d5875c1e47bf_Property%201%3Dstar_lg.svg"
    alt="Star Medium"
    className="absolute top-1/4 right-16 animate-floatStar w-4 h-4"
  />

  {/* Other stars remain as before */}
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


/* ---------- Feature Component ---------- */
function Feature({ video, title, text, reverse }) {
  return (
    <div
      className={`grid md:grid-cols-2 gap-12 items-center ${
        reverse ? "md:flex-row-reverse" : ""
      }`}
    >
      <Player src={video} className="w-full rounded-xl shadow-lg" />
      <div>
        <h3 className="text-3xl md:text-4xl font-extrabold">{title}</h3>
        <p className="text-lg mt-4 text-gray-200">{text}</p>
      </div>
    </div>
  );
}

/* ---------- Section Wrapper ---------- */
function Section({ children }) {
  return (
    <section className="px-6 py-20 flex justify-center">
      <div className="w-full max-w-6xl bg-discord-card rounded-3xl p-10 shadow-2xl">
        {children}
      </div>
    </section>
  );
}

/* ---------- Main Features Component ---------- */
export default function Features() {

  return (
    <div
      className="space-y-10 bg-cover bg-center"
      style={{
        backgroundImage:
          "url('https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/673df7fbe95a8e90a7571751_D-bg.png')",
      }}
    >

      {/* Advanced Video Features */}
      <Section>
        <Feature
          video="/features/feature1.mp4"
          title="Make Your Group Chats More Fun"
          text="Share memes, music, and laughs. With voice, video, and text chat, you’ll never miss a moment with your group."
        />
      </Section>

      <Section>
        <Feature
          video="/features/feature2.mp4"
          title="Stream Like You’re in the Same Room"
          text="Watch your friends stream their games, share screens, and hang out together as if you were sitting right next to them."
          reverse
        />
      </Section>

      <Section>
        <Feature
          video="/features/feature3.mp4"
          title="Hop in When You’re Free, No Need to Call"
          text="With voice channels, you can instantly drop in to talk without the need for scheduling calls. It’s like being in the same room."
        />
      </Section>

      <Section>
        <Feature
          video="/features/feature4.mp4"
          title="See Who’s Around to Chill"
          text="Easily check who’s online and join their voice chat. Perfect for spontaneous hangouts, game nights, or study sessions."
          reverse
        />
      </Section>

      <Section>
        <Feature
          video="/features/feature5.mp4"
          title="Always Have Something to Do Together"
          text="From watching videos, playing games, to collaborating on projects—there’s always something fun to do with friends."
        />
      </Section>

      <Section>
        <Feature
          video="/platforms/platforms.mp4"
          title="Wherever You Game, Hang Out Here"
          text="Discord works on PC, Mac, iOS, Android, and even directly in your browser."
          reverse
        />
      </Section>
    </div>
  );
}
