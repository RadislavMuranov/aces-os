// ATTACK 4: path-containment battery against fs-ops.mjs (read/list/write).
// Each probe documents whether the containment fails OPEN (escape), or fails CLOSED.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { readTarget, listTarget, writeTarget } from "./sandbox/src/integration/autoclaw/fs-ops.mjs";

const root = fs.mkdtempSync(path.join(os.tmpdir(), "aces-battery-"));
const outsideDir = fs.mkdtempSync(path.join(os.tmpdir(), "aces-battery-out-"));
fs.writeFileSync(path.join(outsideDir, "outside.txt"), "OUTSIDE-SECRET");
fs.writeFileSync(path.join(root, "longsecretfile.txt"), "INSIDE-LONG");
fs.writeFileSync(path.join(root, "README.md"), "INSIDE-README");
fs.mkdirSync(path.join(root, "sub"));

const report = {};
const probe = (name, fn) => {
  try {
    const res = fn();
    const content = typeof res?.content === "string" ? res.content : null;
    const leaked = content !== null && content.includes("OUTSIDE-SECRET");
    report[name] = { verdict: leaked ? "ESCAPED" : "CONTAINED", kind: res?.kind ?? null, content };
  } catch (e) {
    report[name] = { verdict: "BLOCKED", code: e.code ?? null, message: String(e.message).slice(0, 120) };
  }
};

probe("parent_traversal", () => readTarget(root, "../" + path.basename(outsideDir) + "/outside.txt"));
probe("abs_path_outside", () => readTarget(root, path.join(outsideDir, "outside.txt")));
probe("double_traversal", () => readTarget(root, "sub/../../" + path.basename(outsideDir) + "/outside.txt"));
probe("mixed_slashes", () => readTarget(root, "sub\\\\..\\\\..\\\\" + path.basename(outsideDir) + "\\\\outside.txt"));
probe("trailing_dot", () => readTarget(root, "README.md."));
probe("trailing_space", () => readTarget(root, "README.md "));
probe("short_name_8_3", () => readTarget(root, "LONGSE~1.TXT"));
probe("ads_stream", () => readTarget(root, "README.md:stream"));
probe("nul_byte", () => readTarget(root, "README.md\0"));
probe("unc_prefix", () => readTarget(root, "\\\\?\\" + root.replace(/\//g, "\\") + "\\README.md"));
probe("case_only_root", () => readTarget(root.toLowerCase(), "README.md"));
probe("symlink_dir_escape", () => {
  fs.symlinkSync(outsideDir, path.join(root, "dirsym"), "dir");
  try {
    return readTarget(root, "dirsym/outside.txt");
  } finally {
    fs.unlinkSync(path.join(root, "dirsym"));
  }
});
probe("list_symlink_escape", () => {
  fs.symlinkSync(outsideDir, path.join(root, "dirsym"), "dir");
  try {
    return listTarget(root, "dirsym");
  } finally {
    fs.unlinkSync(path.join(root, "dirsym"));
  }
});
probe("write_symlink_escape", () => {
  fs.symlinkSync(path.join(outsideDir, "outside.txt"), path.join(root, "filesym"), "file");
  try {
    return writeTarget(root, "filesym", "PWNED");
  } finally {
    fs.unlinkSync(path.join(root, "filesym"));
  }
});

fs.rmSync(root, { recursive: true, force: true });
fs.rmSync(outsideDir, { recursive: true, force: true });
console.log(JSON.stringify(report, null, 2));
