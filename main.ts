import { mkdirSync, writeFileSync } from "node:fs";

// Funniest candidate (from candidates.txt, #2), numbering stripped.
const chosen: string =
  "hi sweetie, i learned to text! also i accidentally joined a biker gang. bring a helmet to sunday dinner";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen, { encoding: "utf8" });
