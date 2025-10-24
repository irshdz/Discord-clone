"use client"; // Client-side component
import { useEffect } from "react";

export default function WebFontLoader() {
  useEffect(() => {
    // SSR-il window undallo enn check cheyyuka
    if (typeof window !== "undefined" && window.WebFont) {
      window.WebFont.load({
        google: {
          families: ["Roboto:400,700", "Open Sans:400,700"]
        }
      });
    }
  }, []);

  return null; // UI-il onnum render cheyyaruthu
}
