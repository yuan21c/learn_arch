# Full Review 周期文档规范

## 1. 周期文档清单
每次 Full Review 创建全新周期，根目录为 docs/chatgpt-reviews/<YYYYMMDDHHmmss>/。必须创建以下八份核心文档：

| 文件 | 职责 | 创建者 | 后续维护者 |
| --- | --- | --- | --- |
| manifest.md | 周期身份、状态、文档索引和入口 | Full Review | 三阶段按权限更新状态和索引 |
| review-design.md | 目标、对象、范围、方法、策略和项目背景 | Full Review | 原则冻结；重大调整须记录并批准 |
| review-framework.md | 审查维度、标准、映射和判定规则 | Full Review | 原则冻结；标准变更须记录并批准 |
| baseline.md | 固定项目基线及有效性 | Full Review | 无；不可覆盖 |
| coverage.md | 对象/维度覆盖矩阵、未覆盖项和证据 | Full Review | 无；固定本轮覆盖结果 |
| issue-register.md | 跨轮次 ISSUE 唯一权威台账 | Full Review | Full Review、Incremental Review |
| cycle-log.md | 周期事件摘要和轮次历史 | Full Review | 三阶段追加 |
| full-review.md | 本轮正式全量审查报告 | Full Review | 无；固定正式报告 |

不得另建 project-overview.md 或 validation-log.md 作为平行核心文档。项目背景并入 review-design.md；验证证据归入所属报告、ISSUE 记录或周期日志。

## 2. manifest.md
记录 cycle ID、仓库、创建时间、周期状态、Full Review 分支/完整 HEAD SHA/工作区状态、基线状态、八份文档路径和状态、后续轮次索引、阻塞项、待批准事项和最近更新时间。周期身份不可改变。

## 3. review-design.md
记录项目定位、目标读者、教学目标、必要背景、审查目标、对象、纳入/排除范围及理由、方法、取证策略、风险、技术环境/版本边界、决策、假设和未知事项。原则冻结；重大调整必须记录原值、新值、原因、影响、批准人和生效范围。

## 4. review-framework.md
定义审查维度/子维度、评价标准、判定规则、证据要求、对象与维度映射、问题分类和优先级语义、覆盖充分性及不可判定处理方式。标准原则冻结；变更必须记录旧新标准、理由、影响、批准和生效时间。

## 5. baseline.md
记录 cycle ID、full-review.md 路径、完整 commit SHA、分支、提交时间、工作区/暂存区/未跟踪状态、覆盖范围、排除项、限制和有效性结论。只有可复现且与审查快照对应的干净提交状态才可标记有效。不可覆盖；不得用 HEAD、增量报告或 Revision commit 补造基线。

## 6. coverage.md
以审查对象 × 维度记录对象标识、路径/章节、应覆盖维度、检查状态（已检查/部分检查/未检查/不适用）、证据、关联 FR、未检查理由和影响。固定本轮覆盖事实，后续阶段不得回写改变。

## 7. issue-register.md 与 cycle-log.md
字段、状态事件、唯一权威边界和维护权限以 references/issue-register-and-cycle-log.md 为准。Full Review 为每个 FR 建立初始记录和状态。

## 8. full-review.md
报告包括周期身份、项目快照、目标范围、方法框架、知识地图/依赖分析、各维度结论、覆盖情况和限制、逐项 FR 证据/影响/根因/建议、风险汇总、修订建议、基线结论、待决事项和交接建议。报告冻结为本轮正式结果。

## 9. 通用要求
FR 编号在本周期内唯一；引用格式为 <cycle-id> / FR-NNN。每项发现有可定位证据、影响、根因和可验证验收方向。明确区分事实、判断、建议和待确认事项。后续阶段使用独立轮次目录，不得覆盖其他周期或历史轮次。
