# MOC — индекс атомов знаний

**Обновлено:** 2026-11-29 · **Всего атомов:** 17 · **Правила:** `../README.md` · **Шаблон:** `../atoms/_ATOM-TEMPLATE.md`

## Восстановление и состояние second-brain-mcp

- [[ATOM-20261128-001]] — живая копия и состояние снапшота (OBSERVED)
- [[ATOM-20261128-002]] — «436/436» непроверяемо на снапшоте (REVIEW)
- [[ATOM-20261128-003]] — фиксы fs-ops: $&/$', TOCTOU, symlink, 8 МБ (OBSERVED)

## Гейты и принуждение

- [[ATOM-20261128-004]] — Stop-гейт aces-hook-engine работает (219 записей, 19 блоков) (OBSERVED)
- [[ATOM-20261128-005]] — AOC-001: контракт в коде, документ восстановлен из реализации (OBSERVED)

## Основания дизайна

- [[ATOM-20261128-006]] — бенчмарк Letta: файлы+grep 74% vs 68.5% (REVIEW)
- [[ATOM-20261128-007]] — граф сеанса 24.11 верифицирован 1:1; AutoClaw Roaming (OBSERVED)
- [[ATOM-20261128-008]] — bootstrap wiki-слоя выполнен, петля запущена (OBSERVED)
- [[ATOM-20261128-009]] — Deny-ACL обходится SeRestorePrivilege; проба под owner невалидна (OBSERVED)
- [[ATOM-20261128-010]] — CodexSandboxUsers лишён Allow Modify на Vault, наложен Deny (REVIEW)
- [[ATOM-20261128-011]] — W4b не принят: вывод был от owner-токена; починка и 16/16 SelfCheck (OBSERVED)
- [[ATOM-20261129-001]] — E3 T2/T3: production-ACL пропускает elevated/SYSTEM/owner (12/12 ALLOWED); E3 NOT IMPLEMENTED (OBSERVED)
- [[ATOM-20261129-002]] — E3 C1–C7 под aces-agent: DENIED во всех рантаймах (PowerShell/cmd/Node); S4U-запуск под агентом невозможен; E3 NOT IMPLEMENTED (OBSERVED)
- [[ATOM-20261129-003]] — Вариант B измерен
- [[ATOM-20261129-004]] — B-min rollout применён (S0-S4): durable-зоны Vault размечены S-1-16-12288:NW, контент и DACL нетронуты, L6 воспроизведён (OBSERVED): MIC закрывает T0/не закрывает T2; полный in-place E3 замораживает store; B-min рекомендован (OBSERVED)

## Петля и acceptance

- [[ATOM-20261129-005]] — полный Wiki-loop end-to-end (цикл 001-004 закрыт коммитом 30c1452); Acceptance Binding закрыт рабочим writer-ом: 12/12 PASS, ACCEPTED-запись с evidence sha256, негативный контроль fail-closed (OBSERVED)
- [[ATOM-20261129-006]] — Acceptance ratified владельцем; ветка опубликована 5569f04..fd3d9c8, post-push verification 5/5, 0 protection-domain; дефект кириллического HOME у встроенного git (OBSERVED)

## Статусы

| Статус | Кол-во |
|---|---|
| OBSERVED | 14 |
| REVIEW | 3 |
| UNKNOWN | 0 |
