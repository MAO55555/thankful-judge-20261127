import fs from 'node:fs';
import path from 'node:path';

const sentences: string[] = [
  "Last October I put thirty tulip bulbs along the fence, each one the depth of my hand in soft ground.",
  "They have been under the soil all winter.",
  "This morning the first green tips are through — three inches, leaning south.",
  "I will not be here when they open.",
  "Thank you for seeing them."
];

const text: string = sentences.join(" ");
const codePoints: number = [...text].length;

if (codePoints < 1 || codePoints > 1000 || text.trim().length === 0) {
  console.error(`Invalid entry length: ${codePoints} code points`);
  process.exit(1);
}

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outputDir, { recursive: true });

const outputPath: string = path.join(outputDir, "entry.txt");
fs.writeFileSync(outputPath, text, { encoding: "utf8" });

console.log(`Wrote ${outputPath} (${codePoints} code points)`);
