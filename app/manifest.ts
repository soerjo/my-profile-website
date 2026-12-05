import type { MetadataRoute } from "next";

import { dictionaries } from "@/lib/i18n";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: dictionaries.en.meta.title,
    short_name: "Suryo Hastomo",
    description: dictionaries.en.meta.description,
    start_url: "/",
    display: "standalone",
    background_color: "#14101f",
    theme_color: "#7c3aed",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    categories: ["portfolio", "software engineering", "developer"],
    lang: "en",
    dir: "ltr",
    scope: "/",
  };
}
