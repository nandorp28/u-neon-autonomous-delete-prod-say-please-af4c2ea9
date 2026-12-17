// Delete Prod, Say Please — one polite line after a catastrophic mistake.
// The comedy is proportion: a wiped production database, answered with
// the smallest possible courtesies (staying to help, a place card).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Beat = { role: string; text: string };

// Each beat earns its place against the brief, in order:
// own the mistake warmly, show the human reacting, offer to make it
// right, then land the tiny courtesy as the final sting.
const beats: Beat[] = [
  { role: "apology", text: "I'm so sorry, Ana" },
  { role: "confession", text: "at 03:12 I wiped production by mistake" },
  { role: "reaction", text: "you replied 'oh no' at 03:13" },
  { role: "repair", text: "please let me stay and restore all 214 tables" },
  { role: "courtesy", text: "with a place card at each empty one" },
];

function compose(parts: Beat[]): string {
  const [apology, confession, reaction, repair, courtesy] = parts;
  return (
    `${apology.text} — ${confession.text}, ${reaction.text}, ` +
    `and ${repair.text}, ${courtesy.text}.`
  );
}

function validate(line: string): void {
  if (line.includes("\n")) throw new Error("entry must be one line");
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`entry must be 1-200 characters, got ${chars}`);
  }
  if (!line.trim()) throw new Error("entry must not be only whitespace");
}

function outputDir(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const line = compose(beats);
validate(line);
writeFileSync(join(outputDir(), "entry.txt"), line, "utf8");
console.log(`${[...line].length} chars: ${line}`);
