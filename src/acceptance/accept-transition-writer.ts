import {
  acceptVerifiedTransition,
  type AcceptanceBinding,
  type AcceptedState,
  type AuthorityAcceptance,
  type StateTransition,
  type VerificationResult,
} from "./accept-verified-transition.ts";

/**
 * Working writer for the Minimal ACES Acceptance Protocol.
 *
 * Turns a fully bound, verified transition into a persisted AcceptedState
 * record via the acceptance kernel. The kernel is the only acceptance
 * boundary; this writer adds no acceptance semantics of its own.
 *
 * Fail-closed: any rejection yields `null` — no record, no partial state.
 */

export interface TransitionManifest {
  transition: StateTransition;
  verification: VerificationResult;
  binding: AcceptanceBinding | null;
  authority: AuthorityAcceptance;
  evidence: {
    path: string;
    algorithm: "sha256";
    sha256: string;
  };
}

export interface AcceptedStateRecord {
  schema: "ACES-ACCEPTED-STATE-RECORD v1";
  recorded_at: string;
  accepted_state: AcceptedState;
  inputs: TransitionManifest;
  provenance: {
    kernel: "src/acceptance/accept-verified-transition.ts";
    writer: "src/acceptance/accept-transition-writer.ts";
    evidence_path: string;
    evidence_sha256: string;
    note: "This record is written by the kernel decision; it does not authorize acceptance by itself.";
  };
}

const EVIDENCE_REF_SUFFIX = "@sha256:";

/**
 * Writer-level gate: the verification context must reconstructibly name the
 * evidence digest, so Verification(PASS) is provably bound to the retained
 * evidence. Mismatch rejects before the kernel is consulted.
 */
export function verificationContextMatchesEvidence(
  verification: VerificationResult,
  evidence: TransitionManifest["evidence"],
): boolean {
  return verification.verification_context_ref.endsWith(
    EVIDENCE_REF_SUFFIX + evidence.sha256,
  );
}

export function produceAcceptedStateRecord(
  manifest: TransitionManifest,
  recorded_at: string,
): AcceptedStateRecord | null {
  if (!verificationContextMatchesEvidence(manifest.verification, manifest.evidence)) {
    return null;
  }

  const accepted = acceptVerifiedTransition(
    manifest.transition,
    manifest.verification,
    manifest.binding,
    manifest.authority,
  );

  if (accepted === null) return null;

  return {
    schema: "ACES-ACCEPTED-STATE-RECORD v1",
    recorded_at,
    accepted_state: accepted,
    inputs: manifest,
    provenance: {
      kernel: "src/acceptance/accept-verified-transition.ts",
      writer: "src/acceptance/accept-transition-writer.ts",
      evidence_path: manifest.evidence.path,
      evidence_sha256: manifest.evidence.sha256,
      note: "This record is written by the kernel decision; it does not authorize acceptance by itself.",
    },
  };
}
