import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I accidentally walked into the wrong wedding this morning, stayed for the whole ceremony out of politeness, and then caught the bouquet.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${excuse}\n`, "utf8");
