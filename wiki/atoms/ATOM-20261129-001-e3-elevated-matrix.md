---
id: ATOM-20261129-001
title: E3 T2/T3 матрица измерена: production-ACL не останавливает elevated/SYSTEM/owner
status: OBSERVED
created: 2026-11-29
updated: 2026-11-29
sources:
  - docs/protection/E3-PROBE-RESULTS.md
  - tools/protection/e3-evidence-20261129/manifest.json
---

На репликах repo/Vault с точной копией production-DACL (per-ACE проверено) все 12 мутаций
(create/overwrite/append/ADS/delete/rename/set_dacl/set_owner/mkdir/junction/hardlink/recursive-delete)
прошли у elevated-администратора (C8, T2 — ожидание дизайна DENIED не выполнено), у админа с
SeBackup/SeRestore/SeTakeOwnership/SeSecurity (C9, T3 BYPASS) и у SYSTEM (C10, T3 BYPASS).
Owner Medium тоже пишет всё (X0) — в production-DACL ему явно выдан FA; Deny только для
aces-agent и Codex-группы. `icacls /setintegritylevel` во всех контекстах — SILENT_NOOP.
E3 остаётся NOT IMPLEMENTED; C1–C7 под aces-agent не измерены (нужен пароль агента).

Related: [[ATOM-20261128-009]] · [[ATOM-20261128-011]]
