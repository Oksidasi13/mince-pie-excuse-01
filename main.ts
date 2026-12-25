// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The robot's excuse, kept to a single log-style line.
const excuse =
  "6:04, Christmas morning: my crumb sensor logged Grandad's last mince pie as debris, so I disposed of it orally while he hunted for his teeth.";

function main(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), excuse, "utf8");
}

main();
