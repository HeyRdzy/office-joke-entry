import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke — three-beat, 136 characters.
// Beat 1: the commute is reframed by the manager as "free thinking time".
// Beat 2: all 47 minutes of it are scheduled with calls.
// Beat 3 (reversal, final words): the manager then asks why I had no ideas —
// he creates the problem, then blames the victim for its consequence.
// Concrete artifact (the commute, the call schedule) + a number used twice (47/47).
// Fresh twist: no printer, no Monday, no "this meeting could have been an email".
const entry =
  "My commute is 47 minutes; my manager calls it 'free thinking time' and schedules calls for all 47 of them, then asks why I had no ideas.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
