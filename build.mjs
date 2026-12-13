import { context } from "esbuild";
import { copyFile, cp, mkdir } from "node:fs/promises";

await mkdir("dist", { recursive: true });
await cp("public", "dist", { recursive: true });
for (const [folder, file, dest] of [
  [
    "@fontsource-variable/manrope",
    "files/manrope-latin-wght-normal.woff2",
    "sans.woff2",
  ],
  [
    "@fontsource/ibm-plex-mono",
    "files/ibm-plex-mono-latin-400-normal.woff2",
    "mono.woff2",
  ],
  ["@fontsource-variable/manrope", "LICENSE", "manrope.txt"],
  ["@fontsource/ibm-plex-mono", "LICENSE", "ibm.txt"],
])
  await copyFile("node_modules/" + folder + "/" + file, "dist/" + dest);
const ctx = await context({
  entryPoints: ["src/main.js"],
  bundle: true,
  minify: true,
  outfile: "dist/app.js",
});
await ctx.rebuild();
if (process.argv.includes("--serve")) {
  const { port } = await ctx.serve({ servedir: "dist", host: "127.0.0.1" });
  console.log("Serving at http://127.0.0.1:" + port);
} else await ctx.dispose();
