import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke — two-beat, 106 characters.
// Beat 1: the commute is reframed by the manager as "free thinking time".
// Beat 2 (reversal, final words): all 47 minutes of it are scheduled with calls.
// Concrete artifact (the commute, the call schedule) + a number used twice (47/47).
// Fresh twist: no printer, no Monday, no "this meeting could have been an email".
const entry =
  "My commute is 47 minutes; my manager calls it 'free thinking time' and schedules calls for all 47 of them.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
