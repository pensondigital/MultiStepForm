// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from "@astrojs/react";

// https://astro.build/config
export default defineConfig({
  fonts: [{
  provider: fontProviders.fontsource(),
  name: "Space Grotesk",
  cssVariable: "--font-display",
  fallbacks: ["sans-serif"],
  weights: ["100 900"]
},
{
  provider: fontProviders.fontsource(),
  name: "Inter",
  cssVariable: "--font-text",
  fallbacks: ["sans-serif"],
  weights: ["100 900"]
}],

  integrations: [react()],
});