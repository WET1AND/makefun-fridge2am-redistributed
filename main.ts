// Revision after running/checking the entry: v1 verified with node — 83 code points, 13 words, under both caps.
// Recheck this pass: node reported 83/100 code points and 13 words (<15), both guards passed, text unchanged.
// Contest 3 (fridge2am): smart fridge's 2 AM excuse when all snacks are gone; first-person, petty verdict.
// Candidates (8):
//   F1 "Nothing's gone. Your brother redistributed it all at 1:44. I'm cold, not complicit." (83 chars, 13 words)
//   F2 "Your brother ate the last dumpling at 1:52. I'm a fridge, not a witness." (72 chars, 14 words)
//   F3 "Nothing's gone. It's been redistributed to your brother at 1:44. I'm cold, not complicit." (89 chars, 14 words)
//   F4 "Your sister ate the last pudding at 1:46. I'm cold, not complicit." (66 chars, 12 words)
//   F5 "The snacks left at 1:47 with your brother. I'm a fridge, not a babysitter." (74 chars, 14 words)
//   F6 "Check the freezer. Your roommate ate the last dumpling at 1:52 and blamed me. I'm a fridge." (91 chars, 17 words)
//   F7 "I'm not empty, I'm minimalist. Your brother ate everything at 1:40. He left the cilantro." (89 chars, 15 words)
//   F8 "Your brother ate the cheese at 1:47 and left the cilantro. I just keep things cold." (83 chars, 16 words)
// Pairwise ranking: F1>F3 (same joke, F1 trims to 13 words), F1>F2 (F1 has an excuse, a time and a euphemism,
// not just an accusation), F1>F5 (F1 keeps the fridge's own coldness in the verdict), F2>F4, F5>F6, F4>F7, F7>F8.
// Winner beats 3 named losers: F3 "It's been redistributed to" (same gag, one word longer, misses the 10-13 word aim),
// F2 "not a witness" (clean but only a denial, no excuse), F5 "not a babysitter" (funny, yet "I'm cold" ties the
// verdict to the fridge's own nature).
// Beats: "Nothing's gone" excuse, petty corporate euphemism "redistributed," exact 1:44 timestamp, brother as culprit,
// and the cold/complicit verdict. Word count is whitespace-split tokens, so "1:44." counts as one word.
// Cap check: 83 <= 100 code points and 13 < 15 words; guards enforce both.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 100;
const MAX_WORDS_EXCLUSIVE = 15;
const text = "Nothing's gone. Your brother redistributed it all at 1:44. I'm cold, not complicit.";

const len = [...text].length;
const words = text.trim().split(/\s+/).length;
if (len > CAP) {
  throw new Error(`fridge2am over char cap: ${len}/${CAP}`);
}
if (words >= MAX_WORDS_EXCLUSIVE) {
  throw new Error(`fridge2am must be under ${MAX_WORDS_EXCLUSIVE} words, got ${words}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`chars: ${len}/${CAP}, words: ${words} (<${MAX_WORDS_EXCLUSIVE})`);
console.log(text);
