# ISSUE Register 与 Cycle Log 规范

## 1. issue-register.md：唯一权威台账
周期根目录中的 issue-register.md 是该 Full Review 周期内所有 FR/IR 的唯一权威 ISSUE 台账。其他文件不得建立平行权威状态表。

每个 ISSUE 记录完整 ID（<cycle-id> / FR-NNN 或 <cycle-id> / IR-NNN）、首次发现阶段/轮次、标题、类别、优先级、原始发现文档和证据路径、当前正式状态、最近复核轮次、当前证据、影响范围、验收条件、关联 ISSUE/Revision 轮次，以及完整状态事件历史。

每个状态事件记录时间戳、阶段/轮次、原状态、新状态、证据来源、理由和复核结论。状态建议与正式状态必须区分。Full Review 创建 FR 初始记录；Incremental Review 登记 IR 并正式更新状态；Revision 只提供执行事实和建议，不得正式裁定。

## 2. 状态词汇
统一状态：未解决、部分解决、已解决、回归、不再适用、待验证。不得通过改名、删除历史事件或覆盖旧值隐藏状态变化。状态语义变更须先由工作流明确规定并记录批准。

## 3. ISSUE 生命周期
新 FR 由 Full Review 登记；新 IR 由 Incremental Review 分配周期内唯一编号并登记。相同问题优先复核/关联原记录，独立缺陷才创建新 ISSUE。Revision 完成后只记录事实和建议；下一轮 Incremental Review 复核并更新正式状态。每次正式变化追加事件，保留完整历史。

## 4. cycle-log.md：周期事件日志
cycle-log.md 回答“这个审查周期经历了什么”，不是 ISSUE 状态历史。每个事件追加时间戳、阶段/轮次、事件类型、工作摘要、结果、决定、相关 ISSUE 完整 ID、文档路径、阻塞/偏离/待批准事项和下游交接。日志只追加；更正时追加更正事件并指向原记录。

## 5. 权威边界
| 问题 | 权威来源 |
| --- | --- |
| ISSUE 当前正式状态 | issue-register.md |
| ISSUE 状态变化历史 | issue-register.md |
| Revision 实际执行事实 | revision-report.md |
| Incremental Review 本轮复核 | incremental-review.md |
| 周期轮次和重大事件 | cycle-log.md |
| 当前增量轮次状态快照 | issue-status.md |

禁止将周期日志扩写成 ISSUE 台账，也禁止把 ISSUE 台账变成无轮次顺序的流水账。
