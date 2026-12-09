// Wi-Fi Password Punchline Sprint — one line, 101 characters (gate: 1-140).
// Twist: a forgotten password is normally a failure of memory; here it is
// reframed as the family's one successful act of secrecy — the password
// stays secret precisely because nobody can recall it. Punchline lands last,
// and the line needs no setup to retell.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Nobody remembers our Wi-Fi password, making it the only secret our family has ever successfully kept.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
