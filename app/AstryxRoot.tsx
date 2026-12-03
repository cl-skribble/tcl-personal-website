"use client";

import { Theme } from "@astryxdesign/core/theme";
import { themes, defaultThemeSlug, themeModes } from "@/src/astryx-themes";

/** Applies the site's Astryx theme (Catalyst Blueprint, dark) to every page. */
export default function AstryxRoot({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={themes[defaultThemeSlug]} mode={themeModes[defaultThemeSlug] ?? "dark"}>
      {children}
    </Theme>
  );
}
