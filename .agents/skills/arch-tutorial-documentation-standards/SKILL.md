---
name: arch-tutorial-documentation-standards
description: Use when creating, reviewing, updating, or handing off documents produced by the Arch tutorial review lifecycle.
---

# Arch Tutorial Documentation Standards

## 1. Purpose and authority
本 Skill 定义 Full Review、Incremental Review 和 Revision 产出文档的通用质量契约，统一文档身份、证据、状态语义、维护权限和交接要求。三个阶段 Skill 仍负责阶段流程、权限、触发条件和阶段决策。本 Skill 不授予修改项目实现或 GitHub 写入权限。

执行三个项目审查工作流时，必须读取本文件，并按阶段读取：
- Full Review：.agents/skills/arch-tutorial-documentation-standards/references/full-review-documents.md；仅在采用拆分模式时，另读取 .agents/skills/arch-tutorial-documentation-standards/references/full-review-plan.md
- Incremental Review：.agents/skills/arch-tutorial-documentation-standards/references/incremental-review-documents.md
- Revision：.agents/skills/arch-tutorial-documentation-standards/references/revision-documents.md
- 涉及周期 ISSUE 台账或日志时：.agents/skills/arch-tutorial-documentation-standards/references/issue-register-and-cycle-log.md

路径均从项目根目录开始。

## 2. Document Identity Contract

每份生命周期文档都必须能识别其项目归属、文档职责、权威状态和来源，但不得机械要求所有文档重复全部身份字段。字段按文档类型和生命周期阶段适用：

| 文档类型 | 必需身份与职责字段 | 条件字段/不应机械重复的字段 |
| --- | --- | --- |
| `manifest.md` | 仓库标识、cycle ID、周期状态、创建/更新时间、维护责任、核心文档索引 | 基线 SHA、分支和工作区状态仅记录 Full Review 建立的基线信息；轮次字段按阶段追加 |
| `review-design.md`、`review-framework.md` | cycle ID、文档目的、创建时间、责任阶段、决策/标准版本状态 | 项目定位、范围、技术边界、审查标准等按各自职责记录；不重复记录每轮当前 HEAD |
| `baseline.md` | cycle ID、基线文档类型、完整 commit SHA、分支、提交时间、有效性和限制 | 不要求阶段轮次 ID；项目快照字段由基线记录本身表达 |
| `coverage.md`、`full-review.md` | cycle ID、Full Review 阶段、文档类型/状态、创建时间、上游项目快照和下游用途 | 报告/覆盖记录中的证据和范围字段按各自规范记录；不要求重复 manifest 的全部索引 |
| `issue-register.md` | cycle ID、权威台账职责、状态/事件记录、维护阶段 | 每项 ISSUE 的来源轮次、证据、状态变化字段按 ISSUE 记录；不要求为整份台账重复当前项目快照 |
| `cycle-log.md` | cycle ID、只追加日志职责、事件时间、阶段/轮次、事件来源 | 每个事件按需引用基线、HEAD、报告路径；不要求在文档头部重复所有事件字段 |
| `incremental-review.md`、`issue-status.md` | cycle ID、IR round ID、阶段、文档类型/状态、基线 SHA、当前项目快照、上游报告 | ISSUE 快照字段按问题逐项记录；不要求复制周期级完整 ISSUE 台账 |
| `revision-plan.md`、`plan-*.md`、`revision-report.md` | cycle ID、Revision round ID、阶段、文档类型/状态、基线 SHA、上游依据、批准范围/状态 | 当前项目快照、具体文件影响、执行和验证字段按总体计划/子计划/报告的职责分别记录 |
| `review-plan.md`（仅拆分模式） | cycle ID、Full Review 阶段、拆分依据、结构确定时间、总体范围关联、子项清单、职责/边界、依赖、验收条件、进度和变更历史 | 子项执行证据和分析放在对应工作记录；不复制完整证据或建立正式 ISSUE 状态 |
| `sub-reviews/SR-*.md`（仅拆分模式） | cycle ID、子项 ID、Full Review 阶段、对应规划条目、范围/边界、执行记录、证据、候选发现和交接 | 不维护权威子项进度状态、正式 FR 编号或 ISSUE 状态；不要求复制周期级完整覆盖矩阵 |

通用字段规则：
- 仓库身份、cycle ID、文档类型/目的和责任阶段必须能从文档本身或其明确的文档头部识别；不能仅依赖目录名。
- round ID 只适用于具体轮次文档及按轮次索引的周期文档；Full Review 根文档不应虚构轮次 ID。
- 基线 SHA 只在文档结论或操作依赖该基线时必需；`baseline.md` 必须记录完整 SHA，后续 IR/Revision 文档必须明确引用其适用基线。
- 当前项目快照只在结论、计划或执行结果依赖当前状态时记录；不可变的设计/框架文档不必随每轮更新当前 HEAD。
- 创建/更新时间、上游依据、下游用途按文档职责记录；只追加日志以事件时间和事件来源为准，不要求重复整份文档的通用元数据。
- 拆分模式下，`review-plan.md` 是子项结构与进度的唯一权威来源；子项工作记录是证据和分析底稿，不得建立第二套进度表。
- 子项候选发现使用 `CAND-NNN` 等候选标识，不属于正式 ISSUE；只有 Full Review 最终综合确认后才能分配 `FR-NNN` 并登记到 `issue-register.md`。

目录名只用于定位，不能单独证明周期或轮次身份。各类文档的专属字段以对应 references 规范为准；本矩阵用于明确适用范围，不替代专属结构。

## 3. Authority and Information Boundaries
文档必须区分已验证事实、审查发现、分析/推断、建议、未决问题和决策。每项事实或发现都应有可定位证据；推断应标记假设；建议应说明收益和取舍；决策应记录决策者、日期和适用范围。报告可摘要权威记录，但摘要不能替代原始来源。不得将计划、实施声明或未验证测试写成已验证事实。

## 4. Evidence and References
- 仓库证据：精确路径和稳定标题/锚点/行号。
- Git 证据：完整 SHA、分支/ref 和比较范围。
- 命令/测试证据：准确命令、必要环境/版本、结果和工件位置。
- 外部证据：权威 URL、发布方、版本/日期、访问日期和适用条件。
- 跨文档证据：完整周期/轮次身份、相对路径和来源章节/标识。
行号易变时同时提供标题或唯一片段。引用失效或含糊属于质量门槛失败。

## 5. Status and History
只使用所属工作流定义的状态值；区分建议、观察和正式接受状态。正式状态变化必须在权威记录中记录时间、阶段/轮次、原状态、新状态、证据和理由。不得重写历史事件。更正必须追加并保留对原记录的引用。阶段报告不得宣称拥有其他文档的权威性。

拆分模式的子项状态只用于表达任务进度，统一由 `review-plan.md` 维护，允许值为 `pending`、`in_progress`、`completed`、`blocked`。该状态与周期 `cycle_status`、正式 ISSUE 状态相互独立。子项工作记录可以说明执行事实和阻塞原因，但不得维护独立的权威状态字段或状态汇总。

## 6. Maintenance and Immutability

每份文档必须具有明确所有者和维护策略。不可变记录定稿后不得改写；只追加日志必须保留历史；可变索引/状态文档只能由指定阶段维护；冻结的设计、框架和基线由 Full Review 阶段创建并确定，后续阶段只读。不得创建与既有权威来源竞争的第二份文档。

### 6.1 拆分辅助文档的维护权限

采用拆分模式时，`review-plan.md` 由 Full Review 负责创建和维护；完整拆分结构必须在任何子项开始前确定。结构确定后，子项范围、职责边界、输入/输出、依赖和验收条件不得由执行者自行改变。子项状态和进度摘要由 Full Review 更新。

子项工作记录由对应子项执行者创建和维护，记录实际执行、证据、分析、候选发现和交接。子项内部步骤可以调整，但不得影响其他子项的既定范围、输入、输出、依赖或验收条件；调整理由写入对应工作记录。

跨子项调整必须先取得用户明确同意。批准前不得执行调整；批准后由 Full Review 更新 `review-plan.md` 和受影响的子项工作记录，并在适用时向 `cycle-log.md` 追加重大事件。原规划和变更历史必须保留。

`coverage.md` 仍由 Full Review 统一维护整个 Full Review 的实际覆盖事实；子项工作记录只提供证据输入。`full-review.md` 仍是唯一正式报告。上述辅助文档不改变八份核心文档的创建、维护和冻结规则。

### 6.2 冻结文档与基线

`review-design.md`、`review-framework.md` 和 `baseline.md` 由 Full Review 阶段创建并确定，作为所属周期的固定材料。Incremental Review 和 Revision 阶段只读取这些文档，不修改或维护它们。

## 7. Handoff Contract
每个阶段输出必须独立可理解并可交接，至少说明周期/轮次身份、目的/状态/责任阶段、上游输入路径、基线和项目快照、事实/分析/建议/待确认边界、完整 ISSUE 标识、已执行和未执行验证、限制、待批准事项、下游用途。拆分模式下，子项交接还必须指出对应 `review-plan.md` 条目、实际覆盖与未覆盖范围、候选发现及其证据、未决依赖和最终综合所需动作。下游不得把未记录的决定视为已批准。

## 8. Document Quality Gate
硬性门槛：身份/职责/所有者/权威来源明确；上游输入可定位；正式结论有充分证据；状态和生命周期边界准确；必需字段完整；维护权限得到遵守；交接足够。质量属性包括清晰度、组织、术语一致性、可读性、简洁性和导航性；例外必须说明理由和影响。

## 9. Completion Checklist
交接前核实必需文档和路径、周期/轮次身份、上游来源、交叉引用、完整 ISSUE 标识、证据、状态、冻结权限、未执行工作、限制、计划偏离、未决事项和下游输入。文件已保存不等于阶段完成。
