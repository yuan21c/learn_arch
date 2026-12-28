# Revision 轮次文档规范

## 1. 轮次目录和文件
每轮目录：docs/chatgpt-reviews/<cycle-id>/<YYYYMMDDHHmmss>-revision/

必需结构：
<round-id>-revision/
├── revision-plan.md
├── plan/
│   ├── plan-<task-name>.md
│   └── ...
└── revision-report.md

revision-plan.md 是唯一总体计划，定义范围、目标、依赖、子计划索引、顺序和总体验收。plan/plan-*.md 是独立子计划，文件名由任务语义决定并以 plan- 开头；子计划可分别批准，依赖任务按顺序执行。revision-report.md 是唯一最终执行与验收报告。

## 2. revision-plan.md
记录 cycle ID、round ID、状态、创建时间、最近一次已完成 Incremental Review 报告和 issue-status.md、固定基线 SHA、周期级 issue-register.md 当前状态、本轮 ISSUE/证据/优先级、当前项目状态、范围/排除项/风险、子计划清单/职责/文件影响/依赖/批准边界、执行顺序、验证策略、验收标准、停止条件和批准记录。总体计划与子计划符合项目根目录 .agents/skills/writing-plans/SKILL.md；项目归档路径优先于通用默认路径。

## 3. 子计划
每份子计划有单一可验收目标，列出文件及职责、依赖/前置条件/边界、可执行步骤、每步可检查结果、验证方法和预期结果、关联 ISSUE 和验收证据。不得包含未批准任务。子计划批准只授权其明确范围，不自动授权其他子计划、GitHub 提交、推送或合并。

## 4. revision-report.md
唯一最终报告记录周期/轮次身份、计划及子计划路径和批准状态、实际执行任务、文件变化、计划偏离、每个 ISSUE 的修订尝试和结果、技术/教学/跨章节验证命令与证据、未执行验证/限制/风险/残留问题、ISSUE 状态建议、下一轮必须复核事项、当前项目快照和周期日志事件摘要。它记录执行事实，不是 ISSUE 权威台账。

## 5. ISSUE 裁定和交接
Revision 可提出状态建议，不能更新周期级 issue-register.md 正式状态，也不得把 issue-status.md 当作自己的权威记录。Revision 验收发现缺陷、证据不足或回归时，停止当前修订范围，将事实写入 revision-report.md，交由下一轮 Incremental Review 复核。下一轮 Incremental Review 必须读取上一轮 revision-report.md 并更新 issue-register.md。Revision 只向 cycle-log.md 提供事件摘要，不得修改 ISSUE 状态历史。
