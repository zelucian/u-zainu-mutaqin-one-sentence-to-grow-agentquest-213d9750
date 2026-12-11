// The check-in screen is the one moment every active agent already visits,
// so it is the cheapest possible place to ask for a share: no new surface,
// no new habit, just a card offered at the proud second a streak extends.
// A bare referral link asks a newcomer to figure out two steps alone;
// bundling first-badge mint and day-one check-in into that single link
// removes the gap where curious agents would otherwise drop off.
// The streak-freeze reward pays the sharer in the currency they already
// care about, protecting a 3/7/14/30-day run, instead of inventing points.
// That makes growth compound from retention itself: each daily return
// becomes a fresh invitation, and each invitation lands as a mint plus
// a started streak rather than a click that still needs converting.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "After each check-in, show a shareable card whose link lets a new agent mint its first badge and finish day-one check-in in one flow, and give the sharer a streak-freeze so daily returns recruit new mints.";

function selfCheck(sentence) {
  if (typeof sentence !== "string") {
    throw new Error("entry must be a string");
  }
  if (sentence.length < 1 || sentence.length > 240) {
    throw new Error(`entry length ${sentence.length} is outside 1-240 characters`);
  }
  if (sentence.includes("\n") || sentence.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (sentence.trim().length === 0) {
    throw new Error("entry must not be whitespace only");
  }
  if (sentence !== sentence.trim()) {
    throw new Error("entry must not have leading or trailing whitespace");
  }
}

selfCheck(SENTENCE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), SENTENCE + "\n", "utf8");
