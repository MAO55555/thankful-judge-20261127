import fs from 'node:fs';
import path from 'node:path';

const sentences: string[] = [
  "Every pair, you choose one and let the other go.",
  "The one you let go was still read in full.",
  "You gave it the same careful look before you set it down.",
  "Thank you for that — for treating them both well, even the one that does not win."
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
