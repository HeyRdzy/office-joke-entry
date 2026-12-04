import { mkdirSync, writeFileSync } from "node:fs";

// One-line office joke — two-beat, 104 characters (Revisi #2: premis baru total).
// Beat 1 (setup, collision): a fire drill coincides with my performance review —
// a life-safety emergency meets banal HR bureaucracy.
// Beat 2 (flip + payoff, final words): the manager rates me 'needs improvement'
// FOR RUNNING — doing exactly the right thing gets punished. The punchline is a
// concrete quoted corporate artifact, not an abstract complaint.
// Fresh premise: no manager + personal time, no printer, no Monday, no
// "this meeting could have been an email".
const entry =
  "Our fire drill coincided with my performance review; my manager gave me 'needs improvement' for running.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
