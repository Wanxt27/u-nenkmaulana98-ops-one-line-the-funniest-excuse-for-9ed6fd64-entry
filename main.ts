import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — I walked into the wrong wedding, stayed for the vows out of politeness, caught the bouquet, and now I'm a bridesmaid.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${excuse}\n`, "utf8");
