import { mkdirSync, writeFileSync } from "node:fs";

// Funniest fresh candidate (from candidates.txt, #6), numbering stripped.
const chosen: string =
  "hi honey, grandpa and i tried a new recipe. the kitchen is fine. the fire truck just left";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", chosen, { encoding: "utf8" });
