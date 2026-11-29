---
id: ATOM-20261129-004
created: 2026-11-29
updated: 2026-11-29
sources:
  - docs/protection/B-MIN-ROLLOUT-PLAN.md
  - tools/protection/b-min-evidence-20261129/
---

# ATOM-20261129-004 — B-min Vault rollout applied (S0–S4)

**Status: OBSERVED · Milestone B-MIN-2026-11-29 «Operational Baseline Verified» closed by the
owner.** Completion conditions met per the supplied evidence; no new components, authority,
ledger, or writer required. Standing directives: evidence and rollback package unchanged;
no commits without separate authorization; T2/T3 residual risks open; ASA-004 NOT
AUTHORIZED; the next scheduled snapshot serves as an additional schedule confirmation.

Post-package confirmations (2026-11-29): snapshot relocation confirmed operationally (manual
task run 07:10, result=0, new log `E:\ACES-Backups\aces-os\snapshot-log.md`, Vault log frozen
at 03:30/23 lines) — Coverage Check 7/7 PASS; `W4B -Verify` re-run with owner-interactive
credentials: 38/38 checks PASS, verdict PASS, BOUNDARY=ENFORCED (agent Medium, privileges
ABSENT, repo attempts DENIED, staging ALLOWED, engine canonical_delta=0).

## Measured state (2026-11-29)

- Durable-зоны Vault `01-Artifact-Registry`, `02-Evidence-and-Verification`,
  `03-Reconciliation-and-Recovery` — все 36 записей с меткой `S-1-16-12288:NW`; корень Vault
  и исключения (`.obsidian`, `.smart-env`, 8 wiki-поддеревьев) без метки; контент 446/446
  идентичен baseline; DACL всех четырёх зон не изменены (полные O/G/D/S descriptor-бэкапы в
  двух локациях — откат возвращает точное pre-S2 состояние).
- L6-паттерн воспроизведён на реплике с production-DACL + меткой: 13/13 мутаций DENIED
  (0 эффектов), чтение открыто — T0 закрыт меткой при неизменном DACL.
- Read path открыт для всех рабочих процессов (чтение не блокируется NW) — Wiki-loop
  продолжает чтение; рабочее пространство записи (repo wiki + exempt-зоны) не тронуто.
- D-1: единственный автоматический writer Vault (snapshot-лог) перенесён в
  `E:\ACES-Backups\aces-os\snapshot-log.md`; Vault-лог заморожен как историческое evidence
  (последняя строка — 03:30 2026-11-29).

## Measured tooling defects (исправлены в ходе rollout, fail-closed)

1. `$env:USERPROFILE` под SYSTEM = `systemprofile` — литеральные пути + UTF-8 BOM обязательны.
2. `SeSecurityPrivilege` у SYSTEM есть, но не включена — нужен явный `Enable`.
3. File-ACE: `S:(ML;NW;;;…)` = 0x57; флаги должны быть пустыми (`S:(ML;;NW;;;…)`).
4. `LabelSddl` в `e3priv.cs`: policy-биты NW=0x1/NR=0x2/NX=0x4 (прежняя карта 2/4/8 печатала
   NW-метки без суффикса); новый canonical `e45a3b3a…2dd`, `e3-probe.ps1` не менялся.
5. Инвентарь: awk `$2` обрезает пути с пробелами; canonical inventory = TSV с полными путями.
6. Секционный enum через `-bor` деградирует `GetSddlForm` до Owner/Group — использовать `::All`.

## Open items

- Coverage Check п.7: первый 03:30-запуск с перенесённым логом (авто-подтверждение).
- `W4B -Verify` повторный прогон — пароль агента вводится владельцем интерактивно.
- L8 поправка: SACL с `ML;OICI` пророс в существующих детей (нужна переоценка условия).
- Подтверждение D-2 rev.3 формулировки и D-3 классификации при появлении durable-кандидатов
  в exempt-зонах (новые top-level каталоги проверяются Coverage Check).

Related: [[ATOM-20261129-001]] · [[ATOM-20261129-002]] · [[ATOM-20261129-003]]
