#!/usr/bin/env node
/**
 * CLI: perform one real accepted transition through the acceptance kernel.
 *
 * Usage:
 *   node --experimental-strip-types tools/acceptance/accept-transition.ts \
 *     --manifest <path.json> --out <path.json>
 *
 * Fail-closed: on any gate failure nothing is written and the process exits 1.
 */

import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { produceAcceptedStateRecord, type TransitionManifest } from "../../src/acceptance/accept-transition-writer.ts";

function fail(message: string): never {
  console.error(`ACCEPT-REJECTED: ${message}`);
  process.exit(1);
}

const args = process.argv.slice(2);
function argValue(name: string): string {
  const index = args.indexOf(name);
  if (index === -1 || index + 1 >= args.length) {
    fail(`missing required argument ${name}`);
  }
  return args[index + 1];
}

const manifestPath = argValue("--manifest");
const outPath = argValue("--out");

let manifest: TransitionManifest;
try {
  manifest = JSON.parse(readFileSync(manifestPath, "utf8")) as TransitionManifest;
} catch (error) {
  fail(`manifest unreadable: ${(error as Error).message}`);
}

// Evidence gate 1: the referenced evidence file must exist and hash to the
// digest recorded in the manifest.
let evidenceBytes: Buffer;
try {
  evidenceBytes = readFileSync(manifest.evidence.path);
} catch (error) {
  fail(`evidence file unreadable: ${(error as Error).message}`);
}

const evidenceSha256 = createHash("sha256").update(evidenceBytes).digest("hex");
if (evidenceSha256 !== manifest.evidence.sha256) {
  fail(`evidence digest mismatch: manifest ${manifest.evidence.sha256}, computed ${evidenceSha256}`);
}

// The remaining gates (verification-context binding, history, PASS, binding
// completeness, authority, cross-boundary refs) run inside the kernel/writer.
const record = produceAcceptedStateRecord(manifest, new Date().toISOString());

if (record === null) {
  fail("acceptance kernel rejected the transition; no record written");
}

writeFileSync(outPath, JSON.stringify(record, null, 2) + "\n");
console.log(
  `ACCEPTED: ${record.accepted_state.transition_ref} -> ${outPath} (evidence sha256:${record.provenance.evidence_sha256})`,
);
