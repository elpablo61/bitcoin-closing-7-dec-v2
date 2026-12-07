import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$48,517. The 13:00 candle tagged the $48,468 high and the 14:00 close held $47,892 above the $47,741 low, so buyers push the close just past the session high.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
