"use client";

import { usePathname } from "next/navigation";
import { IStaticMethods } from "preline/preline";
import { useEffect } from "react";

declare global {
  interface Window {
    HSStaticMethods: IStaticMethods;
  }
}

export default function PrelineScript() {
  const path = usePathname();

  useEffect(() => {
    const loadPreline = async () => {
      await import("preline/preline");

      window.HSStaticMethods.autoInit(["dropdown", "collapse"]);
    };

    loadPreline();
  }, [path]);

  return null;
}
