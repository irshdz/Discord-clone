"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

// ✅ Full language list with codes + flags
const languages = [
  { code: "cs", name: "Čeština" },
  { code: "da", name: "Dansk" },
  { code: "de", name: "Deutsch" },
  { code: "en", name: "English" },
  { code: "en-GB", name: "English (UK)" },
  { code: "es", name: "Español" },
  { code: "es-419", name: "Español (América Latina)" },
  { code: "fr", name: "Français" },
  { code: "hr", name: "Hrvatski" },
  { code: "it", name: "Italiano" },
  { code: "lt", name: "lietuvių kalba" },
  { code: "hu", name: "Magyar" },
  { code: "nl", name: "Nederlands" },
  { code: "no", name: "Norsk" },
  { code: "pl", name: "Polski" },
  { code: "pt-BR", name: "Português (Brasil)" },
  { code: "ro", name: "Română" },
  { code: "fi", name: "Suomi" },
  { code: "sv", name: "Svenska" },
  { code: "vi", name: "Tiếng Việt" },
  { code: "tr", name: "Türkçe" },
  { code: "el", name: "Ελληνικά" },
  { code: "bg", name: "български" },
  { code: "ru", name: "Русский" },
  { code: "uk", name: "Українська" },
  { code: "hi", name: "हिंदी" },
  { code: "th", name: "ไทย" },
  { code: "ko", name: "한국어" },
  { code: "zh-CN", name: "中文" },
  { code: "zh-TW", name: "中文(繁體)" },
  { code: "ja", name: "日本語" }
];

export default function Footer() {
  const [open, setOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState(languages[0]);

  return (
    
    <footer className="relative bg-gradient-to-b from-[#404eed] to-[#5865f2] text-white px-6 lg:px-20 pt-20 pb-60 overflow-hidden">
      
      {/* Footer main grid */}
      <div className="relative z-10 grid grid-cols-2 md:grid-cols-5 gap-12 text-sm">
        
        {/* Left section */}
        <div className="col-span-2 md:col-span-1 space-y-8">
          <img
            src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/66e278299a53f5bf88615e90_Symbol.svg"
            alt="Discord Logo"
            className="w-12"
          />
          

          {/* Language Selector */}
          <div>
            <p className="text-xs mb-2 text-gray-200">Language</p>
            <div className="relative">
              <div
                className="flex items-center justify-between bg-[#5865f2] px-3 py-1.5 rounded-md cursor-pointer"
                onClick={() => setOpen(!open)}
              >
                <div className="flex items-center space-x-2">
                  <span className={`flag ${selectedLang.flag}`} />
                  <span className="text-xs">{selectedLang.name}</span>
                </div>
                <ChevronDown className="w-4 h-4" />
              </div>

              {open && (
                <div className="absolute mt-2 bg-[#404eed] rounded-md shadow-lg max-h-60 overflow-y-auto w-full z-20">
                  {languages.map((lang) => (
                    <div
                      key={lang.code}
                      className="flex items-center px-3 py-2 hover:bg-[#5865f2] cursor-pointer text-xs"
                      onClick={() => {
                        setSelectedLang(lang);
                        setOpen(false);
                      }}
                    >
                      <span className={`flag ${lang.flag} mr-2`} />
                      {lang.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs mb-2 text-gray-200">Social</p>
            <div className="flex space-x-4 mt-2">
              <a href="https://twitter.com/discord" target="_blank">
                <img
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4237b6a1c4fa714f76_x.svg"
                  alt="Twitter"
                  className="w-5 h-5"
                />
              </a>
              <a href="https://www.instagram.com/discord/" target="_blank">
                <img
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe42d907d27f3dead7a0_instagram.svg"
                  alt="Instagram"
                  className="w-5 h-5"
                />
              </a>
              <a href="https://www.facebook.com/discord/" target="_blank">
                <img
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4173c1df8be608c8a2_facebook.svg"
                  alt="Facebook"
                  className="w-5 h-5"
                />
              </a>
              <a href="https://www.youtube.com/discord" target="_blank">
                <img
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe42d907d27f3dead7ad_youtube.svg"
                  alt="YouTube"
                  className="w-5 h-5"
                />
              </a>
              <a href="https://www.tiktok.com/@discord" target="_blank">
                <img
                  src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/65a4fe4152ae5860036dadf1_tiktok.svg"
                  alt="TikTok"
                  className="w-5 h-5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Product */}
        <div>
          <h3 className="font-semibold mb-4">Product</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Download</a></li>
            <li><a href="#">Nitro</a></li>
            <li><a href="#">Status</a></li>
            <li><a href="#">App Directory</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h3 className="font-semibold mb-4">Company</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">About</a></li>
            <li><a href="#">Jobs</a></li>
            <li><a href="#">Brand</a></li>
            <li><a href="#">Newsroom</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h3 className="font-semibold mb-4">Resources</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">College</a></li>
            <li><a href="#">Support</a></li>
            <li><a href="#">Safety</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">StreamKit</a></li>
            <li><a href="#">Creators</a></li>
            <li><a href="#">Community</a></li>
            <li><a href="#">Developers</a></li>
            <li><a href="#">Quests</a></li>
            <li><a href="#">Official 3rd Party Merch</a></li>
            <li><a href="#">Feedback</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div>
          <h3 className="font-semibold mb-4">Policies</h3>
          <ul className="space-y-2 text-sm">
            <li><a href="#">Terms</a></li>
            <li><a href="#">Privacy</a></li>
            <li><a href="#">Cookie Settings</a></li>
            <li><a href="#">Guidelines</a></li>
            <li><a href="#">Acknowledgements</a></li>
            <li><a href="#">Licenses</a></li>
            <li><a href="#">Company Information</a></li>
          </ul>
        </div>
      </div>

      {/* Wordmark background */}
      <div className="absolute inset-x-0 bottom-0 text-center z-0">
        <img
          src="https://cdn.prod.website-files.com/6257adef93867e50d84d30e2/67ac9b4644222140ae614b06_Wordmark.svg"
          alt="Discord"
          className="mx-auto w-[80%] max-w-[1500px] opacity-100"
        />
      </div>
    </footer>
  );
}
