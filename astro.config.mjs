// astro.config.mjs
import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  fonts: [
    {
      name: "CustomFont",
      cssVariable: "--font-custom",
      // 1. Leave this function call completely empty
      provider: fontProviders.local(),
      // 2. Put your variant configurations inside this root options block instead
      options: {
        variants: [
          {
            // 3. Make sure the filename matches your file exactly (including the space)
            // src: ["./src/assets/fonts/Calisto MT Regular.ttf"],
            src: ["./src/assets/fonts/IvoryMonoLLWeb-Light.woff2"],
            weight: "400",
            style: "normal",
          },
        ],
      },
    },
  ],
});
