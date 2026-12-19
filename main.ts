import { existsSync, mkdirSync, writeFileSync } from "node:fs";

const entry =
  "u up? you've flipped me four times, drooled on my best side, and now you're hugging the spare pillow like I won't notice.";

if (!existsSync("/output")) {
  mkdirSync("/output", { recursive: true });
}
const outputPath = "/output/entry.txt";
writeFileSync(outputPath, entry, "utf8");
console.log(`wrote ${outputPath} (${[...entry].length} characters)`);
