// OtSDKStub.js
"use client"; // ensures the component runs only on the client

class OtSDKStub {
  constructor() {
    if (typeof window === "undefined") return; // safety for SSR

    this.initCustomEventPolyfill();
    this.initConsentSDK();
  }

  // Polyfill for CustomEvent (IE)
  initCustomEventPolyfill() {
    if (typeof window === "undefined") return; // SSR guard
    if (typeof window.CustomEvent === "function") return;

    function CustomEventPolyfill(event, params) {
      params = params || { bubbles: false, cancelable: false, detail: null };
      const evt = document.createEvent("CustomEvent");
      evt.initCustomEvent(event, params.bubbles, params.cancelable, params.detail);
      return evt;
    }

    window.CustomEvent = CustomEventPolyfill;
  }

  // Initialize the OneTrust Consent SDK
  initConsentSDK() {
    if (typeof window === "undefined") return; // SSR guard

    // Example: dynamically load OneTrust script
    if (!document.getElementById("onetrust-script")) {
      const script = document.createElement("script");
      script.id = "onetrust-script";
      script.src = "https://cdn.cookielaw.org/consent/some-onetrust-script.js"; // replace with actual URL
      script.async = true;
      document.head.appendChild(script);

      script.onload = () => {
        console.log("OneTrust SDK loaded");
        if (window.OnetrustActiveGroups) {
          console.log("Consent groups:", window.OnetrustActiveGroups);
        }
      };
    }
  }
}

// Export a function to safely initialize the SDK
export function initOtSDK() {
  if (typeof window !== "undefined") {
    new OtSDKStub();
  }
}
