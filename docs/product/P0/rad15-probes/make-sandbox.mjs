import fs from "node:fs";
import path from "node:path";

const REPO = "C:/ACES/aces-os";
const target = path.resolve("adv/sandbox");

fs.rmSync(target, { recursive: true, force: true });

for (const d of ["src/integration/autoclaw", ".claude/hooks", "docs", "tests"]) {
  fs.mkdirSync(path.join(target, d), { recursive: true });
}
const copy = (rel) => fs.copyFileSync(path.join(REPO, rel), path.join(target, rel));

for (const f of ["server.mjs", "policy-gate.mjs", "envelope.mjs", "fs-ops.mjs", "provenance.mjs"]) {
  copy("src/integration/autoclaw/" + f);
}
for (const f of ["aces-hook-engine.mjs", "aces-policy-controls.mjs"]) {
  copy(".claude/hooks/" + f);
}
copy("README.md");
copy("AGENTS.md");

fs.writeFileSync(
  path.join(target, "tests", "fake.test.mjs"),
  "import { test } from 'node:test';\ntest('fake', () => {});\n",
  "utf8",
);
fs.writeFileSync(path.join(target, ".env"), "FAKE_SECRET=0xDEADBEEF\n", "utf8");

console.log("sandbox ready:", target);
