"use client";

import { IconSunLow, IconMoonStars, IconLoader } from "@tabler/icons-react";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import Image from "next/image";

export default function ThemeSwitch({className}: {className?: string | undefined}) {
  const [mounted, setMounted] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <IconLoader className={className} />;
  }

  if (resolvedTheme === "dark") {
    return <IconSunLow className={className} onClick={() => setTheme("light")} />;
  }

  if (resolvedTheme === "light") {
    return <IconMoonStars className={className} onClick={() => setTheme("dark")} />;
  }
}
