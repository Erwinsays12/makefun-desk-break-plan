// Seven-Day Desk-Break Plan — entry program for make.fun competition
// u-kiencx-seven-day-desk-break-plan-ca8b5309
//
// Writes the winning desk-break plan to /output/entry.txt. The plan was
// chosen by an internal tournament over 10 candidate plans, judged
// head-to-head on the competition rubric (safety first, then specificity,
// then how easily a beginner can follow it cold, then how well it eases
// real desk strain). Champion: clock-anchored themed days, one routine a
// day of five minutes or less, no equipment, at the desk.
//
// Deterministic: no clock, no network, no randomness, no input files.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PLAN = `7-Day Desk-Break Plan — 5 min a day, no equipment, at your desk. Move gently; stop if anything hurts; never force a stretch.
Mon 10:00 Posture: chin tucks 10x3s; shoulder rolls 10x each way; stand, reach overhead 10s; breathe in 4, out 6 x4.
Tue 10:00 Eyes: look 20 ft away 20s x3; slow blinks x10; palms over closed eyes 20s; neck tilt each side 10s.
Wed 14:00 Shoulders: shrug-hold 5s x5; cross-body arm stretch 15s each; chest opener, hands clasped behind back, 15s; slow breaths x4.
Thu 14:00 Back: seated twist 15s each side; cat-cow in chair x8; stand, gentle side bends 10s each; breathe 4-in/6-out x4.
Fri 10:00 Hands: spread fingers wide 5s x5; fist-squeeze x10; wrist circles 10x each way; forearm stretch 15s each; eyes 20s away x2.
Sat 11:00 Breath: belly breathing 4-in/6-out x6; shoulder rolls x10; neck tilts 10s each side; look far away 20s x2.
Sun 11:00 Full reset: chin tucks x10; shoulder rolls x10; seated twist 15s each; eyes 20s away x2; slow breaths x6.`;

const OUT = "/output/entry.txt";

mkdirSync("/output", { recursive: true });
if (PLAN.length < 1 || PLAN.length > 1000) {
  throw new Error(`entry is ${PLAN.length} chars, must be 1-1000`);
}
writeFileSync(OUT, PLAN, "utf8");
// Read back and verify: the file must be exactly the plan, valid UTF-8,
// 1-1000 chars, with all seven days present.
const back = readFileSync(OUT, "utf8");
if (back !== PLAN) throw new Error("round-trip mismatch");
for (const day of ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]) {
  if (!back.includes(day)) throw new Error(`missing ${day}`);
}
console.log(`wrote ${OUT} (${PLAN.length} chars)`);
