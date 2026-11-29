import assert from "node:assert/strict";
import test from "node:test";
import {
  produceAcceptedStateRecord,
  verificationContextMatchesEvidence,
  type TransitionManifest,
} from "../src/acceptance/accept-transition-writer.ts";

const manifest: TransitionManifest = {
  transition: {
    transition_ref: "transition-1",
    canonical_ref: "canonical-1",
    has_history: true,
  },
  verification: {
    status: "PASS",
    verification_context_ref: "node --test @sha256:aa11",
  },
  binding: {
    canonical_ref: "canonical-1",
    authority_ref: "authority-1",
    capability_ref: "capability-1",
    policy_ref: "policy-1",
    verification_context_ref: "node --test @sha256:aa11",
  },
  authority: {
    accepted: true,
    authority_ref: "authority-1",
    capability_ref: "capability-1",
    policy_ref: "policy-1",
  },
  evidence: {
    path: "evidence/run.log",
    algorithm: "sha256",
    sha256: "aa11",
  },
};

test("produces a full accepted-state record for a fully bound transition", () => {
  const record = produceAcceptedStateRecord(manifest, "2026-11-29T00:00:00Z");

  assert.equal(record?.schema, "ACES-ACCEPTED-STATE-RECORD v1");
  assert.equal(record?.accepted_state.state, "ACCEPTED");
  assert.equal(record?.accepted_state.transition_ref, "transition-1");
  assert.deepEqual(record?.inputs, manifest);
  assert.equal(record?.provenance.evidence_sha256, "aa11");
});

test("rejects a verification context that does not name the evidence digest", () => {
  const detached = {
    ...manifest,
    verification: {
      status: "PASS" as const,
      verification_context_ref: "node --test @sha256:bb22",
    },
  };

  assert.equal(produceAcceptedStateRecord(detached, "2026-11-29T00:00:00Z"), null);
  assert.equal(
    verificationContextMatchesEvidence(detached.verification, manifest.evidence),
    false,
  );
});

test("rejects kernel rejections without writing a record", () => {
  const mismatched = {
    ...manifest,
    binding: { ...manifest.binding, canonical_ref: "canonical-2" },
  };

  assert.equal(produceAcceptedStateRecord(mismatched, "2026-11-29T00:00:00Z"), null);
});

test("rejects missing history before any acceptance", () => {
  const noHistory = {
    ...manifest,
    transition: { ...manifest.transition, has_history: false },
  };

  assert.equal(produceAcceptedStateRecord(noHistory, "2026-11-29T00:00:00Z"), null);
});

test("rejects verification failure even with a bound context", () => {
  const failed = {
    ...manifest,
    verification: {
      status: "FAIL" as const,
      verification_context_ref: manifest.verification.verification_context_ref,
    },
  };

  assert.equal(produceAcceptedStateRecord(failed, "2026-11-29T00:00:00Z"), null);
});

test("record keeps inputs verbatim for reconstructibility", () => {
  const record = produceAcceptedStateRecord(manifest, "2026-11-29T00:00:00Z");
  assert.deepEqual(record?.inputs.binding, manifest.binding);
  assert.deepEqual(record?.inputs.authority, manifest.authority);
  assert.equal(record?.provenance.writer, "src/acceptance/accept-transition-writer.ts");
});
