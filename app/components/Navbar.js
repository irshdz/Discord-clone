"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  const navItems = [
    { name: "Download", link: "/download" },
    { name: "Nitro", link: "/nitro" },
    { name: "Discover", link: "#" },
    {
      name: "Safety",
      children: {
        Resources: [
          { label: "Family Center", link: "/safety-family-center" },
          { label: "Safety Library", link: "/safety-library" },
          { label: "Safety News", link: "/safety-news" },
          { label: "Teen Charter", link: "/safety-teen-charter" },
        ],
        Hubs: [
          { label: "Parent Hub", link: "/safety-parents" },
          { label: "Policy Hub", link: "/safety-policies" },
          { label: "Privacy Hub", link: "/safety-privacy" },
          { label: "Transparency Hub", link: "/safety-transparency" },
          { label: "Wellbeing Hub", link: "/safety-wellbeing" },
        ],
      },
      decor:
        "https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4dee303240abdd278abf_Egg.webp",
      decorClass: "is-safety",
    },
    {
      name: "Quests",
      children: {
        Resources: [
          { label: "Advertising", link: "/ads/quests" },
          { label: "Success Stories", link: "/ads/quests-success-stories" },
          { label: "Quests FAQ", link: "/ads/quests-faq" },
        ],
      },
      decor:
        "https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4e92695af76b1f7487a3_Set%201%2015.webp",
      decorClass: "is-quests",
    },
    {
      name: "Support",
      children: {
        Resources: [
          { label: "Help Center", link: "https://support.discord.com/hc" },
          {
            label: "Feedback",
            link: "https://support.discord.com/hc/en-us/community/topics",
          },
          {
            label: "Submit a Request",
            link: "https://support.discord.com/hc/en-us/requests/new",
          },
        ],
      },
      decor:
        "https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4b31695af76b1f713594_Discord_Nelly_Pose2_Flying%201.webp",
      decorClass: "is-support",
    },
    {
      name: "Blog",
      children: {
        Collections: [
          { label: "Featured", link: "/blog" },
          { label: "Community", link: "/category/community" },
          { label: "Discord HQ", link: "/category/company" },
          { label: "Engineering & Developers", link: "/category/engineering" },
          { label: "How to Discord", link: "/category/how-to-discord" },
          { label: "Policy & Safety", link: "/category/safety" },
          { label: "Product & Features", link: "/category/product" },
        ],
      },
      decor:
        "https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4c12dbf6be5d792aa920_Clyde%20Cube.webp",
      decorClass: "is-blog",
    },
    {
      name: "Developers",
      children: {
        Featured: [
          { label: "Discord Social SDK", link: "/developers/social-sdk" },
          { label: "Apps and Activities", link: "/developers/build" },
        ],
        Documentation: [
          { label: "Developer Home", link: "/developers" },
          {
            label: "Developer Documentation",
            link: "/developers/docs/intro",
          },
          {
            label: "Developer Applications",
            link: "/developers/applications",
          },
          {
            label: "Developer Help Center",
            link: "https://support-dev.discord.com/hc/en-us",
          },
        ],
      },
      decor:
        "https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/678a4aae3ee9f2e87506de82_Clyde%20(1).webp",
      decorClass: "is-build",
    },
    { name: "Careers", link: "/careers" },
  ];
  // Scroll detection for showing/hiding the specific section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY === 0) {
        setNavVisible(true); // show only at top
      } else {
        setNavVisible(false); // hide on scroll down or up
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Audio Easter Eggs */}
      {Array.from({ length: 5 }, (_, i) => (
        <audio
          key={i}
          id={`easter_egg_audio_${i + 2}`}
          preload="auto"
          className="hidden"
        >
          <source
            src={`https://cdn.discordapp.com/assets/homepage/${i + 2}.m4a`}
            type="audio/mp4"
          />
        </audio>
      ))}

      {/* Smoke GIF */}
      <img
        src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/664754815450cb39bca27b05_Smoke.gif"
        loading="eager"
        id="smoke_gif"
        alt="Smoke"
        className="hidden"
      />

      {/* Navbar */}
      <header className="fixed w-full top-0 left-0 z-50 bg-transparent text-white transition-all duration-300">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between py-4">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <Image
              src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e90ab9506850e8a5dd48e3_Discrod_MainLogo.svg"
              alt="Discord Logo"
              width={146}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Menu - APPLY SCROLL HIDE/SHOW */}
          <nav
            className={`hidden md:flex items-center space-x-8 transition-all duration-500 ${
              navVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
            }`}
          >
            {navItems.map((item) =>
              !item.children ? (
                <Link
                  key={item.name}
                  href={item.link}
                  className="hover:text-blue-400 transition"
                >
                  {item.name}
                </Link>
              ) : (
                <div key={item.name} className="relative group">
                  <button className="flex items-center gap-1 hover:text-blue-400 transition">
                    {item.name}{" "}
                    <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                  </button>
                  <div className="absolute left-0 mt-2 bg-white text-gray-900 rounded-lg shadow-xl opacity-0 translate-y-3 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 ease-out z-50 min-w-[250px]">
                    {Object.entries(item.children).map(([section, links]) => (
                      <div key={section} className="p-4">
                        <h4 className="font-bold mb-2">{section}</h4>
                        <ul className="space-y-1">
                          {links.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.link}
                                className="block hover:text-black"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    {item.decor && (
                      <Image
                        src={item.decor}
                        alt=""
                        width={100}
                        height={100}
                        className={`nav-dd-decor ${item.decorClass}`}
                      />
                    )}
                  </div>
                </div>
              )
            )}
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <Link
              href="https://discord.com/login"
              className="text-sm font-semibold px-5 py-2 rounded-full bg-white text-black hover:opacity-90 transition"
            >
              Log In
            </Link>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden text-white"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-gray-900 px-6 py-4 space-y-4">
            {navItems.map((item) =>
              !item.children ? (
                <Link
                  key={item.name}
                  href={item.link}
                  className="block hover:text-blue-400"
                >
                  {item.name}
                </Link>
              ) : (
                <details key={item.name} className="group">
                  <summary className="flex justify-between items-center cursor-pointer">
                    {item.name} <ChevronDown size={16} />
                  </summary>
                  <div className="pl-4 mt-2 space-y-2 text-gray-300">
                    {Object.values(item.children)
                      .flat()
                      .map((link) => (
                        <Link
                          key={link.label}
                          href={link.link}
                          className="block hover:text-white"
                        >
                          {link.label}
                        </Link>
                      ))}
                  </div>
                </details>
              )
            )}
            <Link
              href="https://discord.com/app"
              className="block bg-white text-black py-2 px-4 rounded-full text-center hover:opacity-90"
            >
              Log In
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
