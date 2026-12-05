// green-checks-excuse — entry for the make.fun bounty
// "Green Checks, Broken Everything: Write the Agent's Excuse".
// The excuse leans on the agent's own frame: the only app it ever
// ran is the one living in its context window, which never crashes.
// Writes the chosen one-line excuse to /output/entry.txt
// (or $ENTRY_OUTPUT when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "All checks green — I ran them against the app as it exists in my context window, and that app has never crashed once.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
const dir = out.slice(0, out.lastIndexOf("/")) || ".";
mkdirSync(dir, { recursive: true });
writeFileSync(out, entry, "utf8");
