import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin, loadEnv } from "vite";

const metaOGDynamicAssetsPlugin = (url: string): Plugin => {
  let iconAssetPath = "";

  return {
    name: "meta-dynamic-assets",
    generateBundle(_options, bundle) {
      for (const item of Object.values(bundle)) {
        if (item.type === "asset" && item.fileName.startsWith("assets/emblem"))
          iconAssetPath = `/${item.fileName}`;
      }
    },

    transformIndexHtml(html) {
      const metaOGTags = [
        `<link rel="icon" href="${url + iconAssetPath}" sizes="64x64px" />\n\n`,
        '\t\t<meta property="og:type" content="website" />\n',
        `\t\t<meta property="og:url" content="${url}" />\n`,
        '\t\t<meta property="og:title" content="TwinsMetal processing" />\n',
        '\t\t<meta property="og:description" content="Sajt preduzetnika prezentuje pružanje usluga svih vrsta CNC mašinske obrade i proizvodnje" />\n',
        `\t\t<meta property="og:image" content="${url}" />`,
      ];

      return html.replace(
        /<link\s+rel="icon"\s+href="[^"]*"\s*\/? sizes="64x64px">/,
        metaOGTags.join(""),
      );
    },
  };
};

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd());

  const plugins = [react()];

  if (mode === "production")
    plugins.push([metaOGDynamicAssetsPlugin(env.VITE_URL)]);

  return {
    plugins,
    build: {
      rolldownOptions: {
        output: {
          assetFileNames: (assetInfo) => {
            return assetInfo.names[0] === "emblem.png"
              ? "assets/[name][extname]"
              : "assets/[name]-[hash][extname]";
          },
        },
      },
    },
  };
});
