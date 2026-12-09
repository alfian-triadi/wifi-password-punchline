// Twist: a forgotten password is normally a failure of memory; here it is
// reframed as the family's one successful act of secrecy — the password
// stays secret precisely because nobody can recall it. Punchline lands last.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Nobody remembers our Wi-Fi password, making it the only secret our family has ever successfully kept.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
