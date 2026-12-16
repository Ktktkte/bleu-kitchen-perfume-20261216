import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));

const entry = `Inspired by Bleu de Chanel. Weigh with a 0.1g scale in a clean glass. Concentrate 10.0g: lemon 1.5g, grapefruit 1.5g, mint 0.3g, ginger 0.6g, cedarwood 2.5g, sandalwood 2.0g, incense 1.6g. Pyramid: citrus and mint on top, ginger and grapefruit in the heart, cedarwood, sandalwood and incense as the base anchor. Add woods and incense first, then ginger, then citrus and mint last. Pour in 40g perfumer's alcohol (50g total, about 20% perfume), stir or shake well, then funnel into an amber spray bottle. Rest dark and cool 3-4 weeks, shaking daily the first week, then leave still; keep away from heat and sun. Patch test: dab on your inner arm or elbow crease, wait 24 hours, and do not use if itchy or red. Keep citrus-treated skin out of sunlight.`;

const requested = process.env.MAKEFUN_OUTPUT_DIR;
const outputDir = requested
  ? isAbsolute(requested)
    ? requested
    : join(scriptDir, requested)
  : "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to entry.txt`);
