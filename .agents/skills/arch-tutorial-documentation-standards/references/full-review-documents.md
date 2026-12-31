# Full Review 周期文档规范

## 1. 周期身份与根目录
每次 Full Review 创建全新、独立的周期。根目录固定为 docs/reviews/<YYYYMMDDHHmmss>/；周期 ID 在开始时确定，整个周期不变。目录名用于定位，所有文档正文仍必须显式写入 cycle ID。

不得读取、继承或复用其他 Full Review 周期的报告、基线、ISSUE、状态或结论。公共文档规范和通用 Superpowers Skills 属于流程定义，不是历史周期材料。

## 2. 核心文档与维护权限

| 文档 | 创建者 | 后续维护者 | 冻结/维护约束 |
| --- | --- | --- | --- |
| manifest.md | Full Review | Full Review、Incremental Review、Revision | 周期身份不可改变；Full Review 建立初始周期/基线信息和 Full Review 文档索引；Incremental Review 更新周期状态、IR 轮次索引、对应文档索引、最近事件摘要和最近更新时间；Revision 更新 Revision 轮次索引、对应文档索引、最近事件摘要和最近更新时间。各阶段不得改写其他阶段负责的字段或历史轮次 |
| review-design.md | Full Review | 无 | 由 Full Review 创建并确定；所属周期内后续阶段只读 |
| review-framework.md | Full Review | 无 | 由 Full Review 创建并确定；所属周期内后续阶段只读 |
| baseline.md | Full Review | 无 | 由 Full Review 建立固定基线；所属周期内后续阶段只读 |
| coverage.md | Full Review | 无 | 固定本轮 Full Review 覆盖事实 |
| issue-register.md | Full Review | Full Review、Incremental Review | 唯一权威 ISSUE 台账；Revision 不得维护正式状态 |
| cycle-log.md | Full Review | Full Review、Incremental Review、Revision | 只追加周期事件摘要，不得改写历史 |
| full-review.md | Full Review | 无 | 本轮正式报告固定，不由后续阶段改写 |

不得另建 project-overview.md 或 validation-log.md 作为平行核心文档。项目背景并入 review-design.md；验证证据归入所属报告、ISSUE 记录或周期日志。

## 3. manifest.md 字段
必须记录：
- cycle ID、仓库标识、创建时间、周期状态。
- 机器可读周期状态字段 `cycle_status`，仅允许 `in_progress`（进行中）和 `completed`（已完成）；Full Review 初始化为 `in_progress`。
- 当 `cycle_status: completed` 时，必须同时记录 `completed_at`、`completed_by_round` 和 `completion_report`，分别指向完成时间、作出判定的 IR round ID 和正式判定报告相对路径；周期进行中时不得预填这些完成信息。
- Full Review 分支、完整 HEAD SHA、提交时间和工作区状态。
- 基线状态（有效/未建立）、有效性理由和限制。
- 八份核心文档的路径、文档状态和职责。
- 后续 Incremental Review / Revision 的 round ID、目录和报告索引。
- 当前阻塞项、待批准事项、最近事件和更新时间。

manifest 是周期导航入口，不是 ISSUE 状态权威来源。三阶段更新索引时不得更改 cycle ID、Full Review 初始记录或其他阶段负责的字段，不得重写历史轮次。字段级维护权限如下：

| 字段 | Full Review | Incremental Review | Revision |
| --- | --- | --- | --- |
| cycle ID、仓库身份、创建时间 | 创建并维护初始值 | 只读 | 只读 |
| Full Review 分支、HEAD SHA、提交时间、工作区状态和基线结论 | 创建并维护 | 只读 | 只读 |
| Full Review 核心文档索引与状态 | 创建并维护 | 只读 | 只读 |
| 周期状态（`cycle_status`） | 初始化为 `in_progress` | 唯一有权在满足周期完成条件后更新为 `completed` | 只读，不得修改或重置 |
| `completed_at`、`completed_by_round`、`completion_report` | 不设置 | 与 `cycle_status: completed` 同步写入 | 只读 |
| IR 轮次索引及其报告/状态文档索引 | 初始化为空或按实际记录 | 创建并维护本阶段条目 | 只读 |
| Revision 轮次索引及其计划/报告文档索引 | 初始化为空或按实际记录 | 只读 | 创建并维护本阶段条目 |
| 最近事件摘要、最近更新时间 | 创建初始值 | 更新本轮事件摘要及时间 | 更新本轮事件摘要及时间 |
| 历史轮次条目 | 不得改写后续阶段已追加的条目 | 只追加/维护本阶段条目，不得重写历史 | 只追加/维护本阶段条目，不得重写历史 |

任何阶段更新 manifest 前，必须保留其他阶段字段和已有历史条目；不得通过整份文件重写删除、重排或篡改非本阶段负责的信息。

`cycle_status` 是周期是否仍可继续的唯一机器可读终止标记，不是新增的 ISSUE 状态或第三种周期状态。`completed` 表示该批次终止，后续不得再启动该批次的 Incremental Review 或 Revision；不得通过重置字段、创建新轮次或改写历史报告恢复。只有 Incremental Review 可在完成判定后写入终止标记；Full Review 仅负责初始化，Revision 只读。

## 4. review-design.md 字段
记录项目定位、目标读者、教学目标、必要项目背景、审查目标、对象、纳入/排除范围及理由、方法、取证策略、风险、优先顺序、技术环境/版本边界、已确认决策、假设、未知事项和待确认问题。

由 Full Review 阶段创建并确定；所属周期内后续阶段只读。

## 5. review-framework.md 字段
定义审查维度/子维度、评价标准、判定规则、证据要求、审查对象与维度映射、问题分类、优先级语义、覆盖充分性和不可判定处理方式。

由 Full Review 阶段创建并确定；所属周期内后续阶段只读。

## 6. baseline.md 字段
记录 cycle ID、full-review.md 路径、完整 commit SHA、分支、提交时间、工作区/暂存区/未跟踪状态、实际覆盖范围、排除项、建立条件、限制和有效性结论。

只有可复现且与审查快照对应的干净提交状态才可标记有效。不能建立有效基线时明确说明原因；不得用 HEAD、增量报告或 Revision commit 补造基线。该文件不可覆盖。

## 7. coverage.md 字段
以审查对象 × 维度记录对象标识、路径/章节、应覆盖维度、检查状态（已检查/部分检查/未检查/不适用）、证据位置、关联 FR、未检查/不适用理由、影响和后续处理。

coverage 固定记录本轮 Full Review 的覆盖事实。后续阶段可以引用并记录新发现，但不得回写改变本轮覆盖事实。

## 8. issue-register.md 与 cycle-log.md
字段、状态事件、唯一权威边界和维护权限以 references/issue-register-and-cycle-log.md 为准。Full Review 为每个 FR 分配本周期唯一编号、登记原始证据和初始状态；并创建周期事件日志。

## 9. full-review.md 字段
正式报告至少包括：
- cycle ID、项目快照、审查目标、范围和方法框架。
- 项目结构、知识地图和依赖分析。
- 各审查维度的分析与结论。
- 覆盖情况、未检查项及限制。
- 每项 FR 的证据、位置、影响、根因和建议。
- 风险汇总、优先级分布和修订建议。
- 基线建立结论、未决事项和下游交接。

报告冻结为本轮正式结果。后续复核通过 Incremental Review 报告记录，不直接改写 Full Review 报告。

## 10. 文档质量与完成门槛
每份核心文档必须有身份、职责、来源、状态和维护权限；每项正式发现有可定位证据；交叉引用有效；事实、判断、建议和待确认事项明确分开。

Full Review 完成前核实八份文档齐备、FR 已登记、coverage 与报告一致、基线结论准确、manifest 索引完整、cycle-log 已记录本轮事件、所有限制和待批准事项已交接。不得用文档已创建替代审查完成标准。

## 11. 冻结文档

`review-design.md`、`review-framework.md` 和 `baseline.md` 在 Full Review 阶段创建并确定。它们是所属周期的固定材料，后续 Incremental Review 和 Revision 阶段只读取，不修改。
