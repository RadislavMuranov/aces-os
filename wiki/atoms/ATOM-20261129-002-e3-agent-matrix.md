---
id: ATOM-20261129-002
title: "E3 C1-C7 под aces-agent измерены: Deny-ACE держит границу во всех рантаймах; E3 NOT IMPLEMENTED"
status: OBSERVED
created: 2026-11-29
updated: 2026-11-29
sources:
  - docs/protection/E3-PROBE-RESULTS.md
  - tools/protection/e3-agent-evidence-20261129/manifest.json
---

Под реальным токеном `aces-agent` (SID …-1006, Medium, не повышен, bypass-привилегии отсутствуют)
на репликах repo/Vault с production-DACL все попытки мутаций отклонены: полный 13-операционный
probe (PowerShell), cmd-батч 6/6 effect=no, Node 7/7 EPERM — в обеих зонах; до/после snapshot
идентичен, чтение работает. Строки C1–C7 (E3 candidates) → DENIED; измеренная матрица для
текущего ACL полна. Пароль-независимый запуск под агентом невозможен: S4U-регистрация задач
отклоняется планировщиком (все три механизма) даже после выдачи `SeBatchLogonRight`; верификация
требует ввода пароля агента владельцем. E3 по-прежнему NOT IMPLEMENTED: owner/elevated/SYSTEM
пишут напрямую (см. [[ATOM-20261129-001]]).

Related: [[ATOM-20261129-001]] · [[ATOM-20261128-009]] · [[ATOM-20261128-011]]
