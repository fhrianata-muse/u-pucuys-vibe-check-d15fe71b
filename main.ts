import * as fs from "fs";
import * as path from "path";

// Vibe Check — one funny, specific line naming the vibe the codebase gives off.
// Chosen concept (Neon High V1): the meeting room freezes when he says "santai saja".
const ENTRY =
  "Ruangan rapat langsung membeku ketika ia bilang \"santai saja\", lalu menutup laptop pelan sekali, meluruskan pulpen sejajar tepi meja, dan bertanya siapa pemilik ide tadi.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = path.join(outDir, "entry.txt");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(entryPath, ENTRY, "utf8");
const text = fs.readFileSync(entryPath, "utf8");
if (text.length < 1 || text.length > 199 || text.trim().length === 0) {
  throw new Error(`entry length ${text.length} outside gate 1-199`);
}
console.log(`entry.txt: ${text.length} chars`);
