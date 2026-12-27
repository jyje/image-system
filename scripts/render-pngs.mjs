import { execFileSync } from "node:child_process";
import { readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const assetsDir = fileURLToPath(new URL("../gallery/assets/", import.meta.url));
const svgs = readdirSync(assetsDir).filter((file) => file.endsWith(".svg")).sort();

for (const svg of svgs) {
  const input = `${assetsDir}${svg}`;
  const output = input.replace(/\.svg$/, ".png");
  execFileSync("rsvg-convert", [input, "-o", output], { stdio: "inherit" });
}

console.log(`Rendered ${svgs.length} matching PNG files from gallery/assets/*.svg.`);
