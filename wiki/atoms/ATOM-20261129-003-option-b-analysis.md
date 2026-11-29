---
id: ATOM-20261129-003
title: "Вариант B измерен: MIC закрывает T0, не закрывает T2; полный in-place E3 замораживает store; B-min рекомендован как floor"
status: OBSERVED
created: 2026-11-29
updated: 2026-11-29
sources:
  - docs/protection/E3-OPTION-B-ANALYSIS.md
  - tools/protection/e3-label-evidence-20261129/
---

На staging-репликах измерено: High mandatory label + NW отклоняет Medium-запись владельца при
явном `Allow FA` (T0 закрыт меткой, DACL не тронут); повышенный High пишет на своём уровне
(T2 меткой не закрывается); DACL+MIC без отдельного writer не оставляет ни одной пишущей
identity — store замерзает, единственный writer становится неконтролируемым. Установка метки
равной собственному IL роняет процесс (AV), выше — 1314; High ставится только из SYSTEM.
Прежний факт «icacls set_label SILENT_NOOP» — артефакт английского regex на локализованном
Windows (исправлено: SACL-чтение в `e3priv.cs` `LabelSddl`, probe v3). Полноценный in-place E3
невозможен без ASA-004; B-min (Vault: label + read-only для working session; repo — Git-backed
working tree) рекомендован как security floor.

Related: [[ATOM-20261129-001]] · [[ATOM-20261129-002]]
