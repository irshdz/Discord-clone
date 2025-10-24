"use client";

import { useEffect } from "react";
import { initOtSDK } from "./OtSDKStub";

export default function App() {
  useEffect(() => {
    initOtSDK(); // safe, runs only on client
  }, []);

  return <div>My App</div>;
}
