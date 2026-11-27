// news-image-20261127 entry: "The World Today — Friday 27 November 2026".
//
// The poster itself ships in this repository as entry.png, rendered from a
// hand-built front page whose 13 stories were each verified, from the text of
// the source article, as news of Friday 27 November 2026. This program's only
// job is to deliver that image to the harness output location, byte for byte,
// every run.

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));

console.log("wrote entry.png to " + outDir);
