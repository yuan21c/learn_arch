# Revision 轮次文档规范

## 1. 轮次身份、目录与文件

每轮目录：`docs/reviews/<cycle-id>/<YYYYMMDDHHmmss>-revision/`

必需结构：
```
<round-id>-revision/
├── revision-plan.md
├── plan/                         # 仅在需要拆分计划时创建
│   ├── plan-<task-name>.md
│   └── ...
└── revision-report.md
```

每轮始终包含唯一 `revision-plan.md` 和唯一 `revision-report.md`。`plan/` 是可选目录，仅当任务确有必要拆分为多个可独立执行、验收的子计划时创建；无需拆分时不得创建该目录或子计划。

`revision-plan.md` 在单计划模式下直接定义本轮全部实施任务、文件范围、任务顺序与依赖、验证、验收和批准记录；在拆分模式下定义总体范围、目标、子计划索引、依赖、执行顺序、批准边界和总体验收。单计划获用户明确批准后直接执行；拆分模式必须先批准总体计划，再逐份批准子计划后按依赖顺序实施。`revision-report.md` 是唯一最终执行与验收报告。

## 2. 启动读取清单

启动任何本批次 Revision 前，必须首先读取周期根目录 `manifest.md` 并检查 `cycle_status`。仅当值为 `in_progress` 时才可继续；若为 `completed`，必须停止，不得制定或执行新修订；字段缺失、值无效、与 `cycle-log.md` 的 `Cycle Completed` 事件冲突或无法确认时，暂停并核实，不得推断周期仍开放。

无条件必读：
- 周期上下文：`manifest.md`、`baseline.md`、`issue-register.md`、`cycle-log.md`。
- 当前批次 Full Review 正式报告、待修订 FR 原始记录及其证据。
- 当前项目代码、文档、目录、Git 状态、贡献规范和适用 Skills。

条件必读：
- 若本周期已有已完成 Incremental Review：读取最近一次已完成轮次的 `incremental-review.md`、`issue-status.md`，以及本轮相关 IR 原始记录和证据。
- 若本周期尚无已完成 Incremental Review：检查周期目录并在本轮 `revision-plan.md` 记录不存在历史 IR 轮次的核实结果；以 Full Review 正式报告、FR 原始记录、有效 baseline 和初始 `issue-register.md` 作为首次 Revision 输入。不得虚构历史 IR，也不得将其他 Full Review 周期的 IR 当作本周期输入。

按相关性读取本周期历史 `revision-plan.md` 和 `revision-report.md`。仅当历史轮次实际采用拆分计划时，读取相关 `plan/plan-*.md`。若本周期尚无历史 Revision，必须检查周期目录并记录不存在历史 Revision 轮次的核实结果；不得虚构上一轮计划、子计划或报告，也不得把其他 Full Review 周期的 Revision 记录当作本周期历史。若当前阶段必需材料缺失、周期身份冲突或 ISSUE 状态与证据不一致，不得直接制定计划。

## 3. revision-plan.md 必需结构

始终记录 cycle ID、round ID、状态、创建时间、上游依据、固定基线 SHA、周期级 issue-register.md 当前状态、本轮 ISSUE/证据/优先级、当前项目状态、范围/排除项/风险、实施任务、任务顺序与依赖、验证策略、验收标准、停止条件和批准记录。

- 单计划模式：完整列出所有实施任务、文件清单/职责、具体修改意图、步骤、验证和验收标准。
- 拆分模式：额外列出子计划清单、职责、文件影响、依赖、执行顺序和批准边界；各子计划分别记录自身的交付目标、文件清单、具体步骤、验证和验收标准。

上游依据按实际周期阶段填写：首次 Revision 必须引用 Full Review 正式报告、待修订 FR 原始记录、有效 baseline 和初始 issue-register.md；若本周期已有已完成 Incremental Review，则 additionally 引用最近一次已完成的增量审查报告、issue-status.md 及相关 IR 原始记录。不得将不存在的增量审查材料列为必需输入。

计划必须符合项目根目录 `.agents/skills/writing-plans/SKILL.md` 的计划结构、步骤粒度和自检要求。项目归档路径和可选子计划目录优先于 writing-plans 的通用默认路径。

## 4. 计划与批准规范

是否拆分由任务规模、任务间依赖和任务能否独立执行、验收决定。若一个计划能够清楚覆盖全部任务，且不存在需要独立批准或分批控制的实质边界，应采用单计划；不得为了形式完整而人为拆分。

**单计划模式：**
1. 先完成调查和方案讨论，编写完整的 `revision-plan.md`。
2. 向用户完整展示该计划并取得明确批准。
3. 用户批准后，直接执行计划中明确列出的任务；不创建 `plan/`，不编写子计划，不增加第二层批准。

**拆分计划模式：**
1. 先完成调查和方案讨论，编写唯一总体 `revision-plan.md`。
2. 向用户完整展示总体计划并取得明确批准；未获批准不得开始编写子计划。
3. 总体计划批准仅授权进入子计划编写阶段，不代表任何子计划已获批准或可执行。
4. 总体计划获批后，编写 `plan/plan-*.md` 子计划，并逐份向用户展示。
5. 每份子计划必须单独取得用户明确批准后方可执行；未获批准的子计划不得执行。
6. 子计划批准仅覆盖该子计划明确列出的文件、内容、步骤和验收范围；存在依赖时按依赖顺序执行。

以下不构成批准：表示理解、提出意见、询问细节、要求修改计划、沉默或 Agent 自行判断。用户要求调整计划时，更新对应文档并重新展示受影响内容，再次等待相应层级的明确批准。

## 5. revision-report.md 必需结构

唯一最终报告记录周期/轮次身份、计划路径和批准状态（单计划批准，或总体计划及子计划批准状态）、实际执行任务、文件变化、计划偏离、每个 ISSUE 的修订尝试和结果、技术/教学/跨章节验证命令与证据、未执行验证/限制/风险/残留问题、ISSUE 状态建议、下一轮必须复核事项、当前项目快照和周期日志事件摘要。

报告只记录执行事实和建议，不是 ISSUE 权威台账。不得把计划状态或修订者声明写成正式 ISSUE 状态。

## 6. ISSUE 裁定边界

- Revision 可提出状态建议，不能更新周期级 issue-register.md 正式状态。
- Revision 不得把 issue-status.md 当作自己的权威记录。
- Revision 验收发现缺陷、回归、证据不足或未达到验收条件时，停止当前修订范围，将事实写入 revision-report.md，交由下一轮 Incremental Review 复核。
- 下一轮 Incremental Review 必须读取上一轮 revision-report.md，基于当前项目状态重新验证并更新 issue-register.md。
- Revision 不得因自己的验收通过而宣布 ISSUE 已解决或周期完成。

## 7. cycle-log 更新规则

Revision 在本轮结束时，按职责更新周期级 `manifest.md` 中本阶段的 Revision 轮次/文档索引及最近更新时间，并向 `cycle-log.md` 追加事件摘要，记录 round ID、计划模式（单计划/拆分计划）、计划批准状态、已批准及实际执行的任务（拆分模式下记录子计划）、执行结果、验证、偏离计划、残留问题、相关 ISSUE 和 `revision-report.md` 路径。只追加事件，不更新 ISSUE 状态历史；不得改写其他阶段的 manifest 字段或历史事件。Revision 对 `cycle_status`、`completed_at`、`completed_by_round` 和 `completion_report` 始终只读，不得创建、修改或撤销周期终止标记。

## 8. 完成门槛

单计划模式下，唯一 `revision-plan.md` 已获明确批准，且计划执行范围清晰；拆分模式下，总体计划和已执行子计划的批准范围清晰。执行没有越界；唯一 `revision-report.md` 完整记录事实和证据；所有未执行验证和残留风险已披露；状态仅作为建议；cycle-log 已追加；下一轮 Incremental Review 的必读交接信息完整。
