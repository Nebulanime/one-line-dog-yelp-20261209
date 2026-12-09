import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/**
 * A dog's one-line Yelp review: the floor, reviewed as a restaurant.
 *
 * Prints exactly one line: five stars, the dog logic up front (snacks
 * first, no waiting, no judgment), and a last line that lands.
 *
 * The judge compares entries by the file at /output/entry.txt, so the
 * program writes the same one line there too (outside the grader,
 * MAKEFUN_OUTPUT_DIR stands in for /output).
 */

const REVIEW =
  "\u2605\u2605\u2605\u2605\u2605 The floor: dropped cheese, mystery crumbs, " +
  "and one grape everyone screamed about \u2014 no menu, no waiting, " +
  "no judgment, dinner just appears like magic. " +
  "Best restaurant in the house.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW + "\n", "utf8");
console.log(REVIEW);
