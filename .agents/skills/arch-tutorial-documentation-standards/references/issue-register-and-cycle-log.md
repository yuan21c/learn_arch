# ISSUE Register 与 Cycle Log 规范

## 1. issue-register.md：唯一权威台账
周期根目录中的 issue-register.md 是该 Full Review 周期内所有 FR/IR 的唯一权威 ISSUE 台账。其他文档不得建立平行权威状态表。

每个 ISSUE 必须记录：
- 完整 ID：<cycle-id> / FR-NNN 或 <cycle-id> / IR-NNN。
- 首次发现阶段、轮次、标题、类别和优先级。
- 原始发现报告、证据路径和首次登记时间。
- 当前正式状态、最近一次复核轮次和更新时间。
- 当前证据、影响范围、验收条件和未解决部分。
- 关联 FR/IR、Revision 轮次和相关文件。
- 完整状态事件历史。

## 2. 状态事件结构
每次正式状态变化追加一条事件，至少记录时间戳、执行阶段/轮次、原状态、新状态、证据来源、变更理由、复核结论和报告路径。不得覆盖旧事件；纠错必须追加更正并关联原事件。

## 3. 状态词汇与权限
统一状态：未解决、部分解决、已解决、回归、不再适用、待验证。

- Full Review：创建 FR 初始记录和初始状态。
- Incremental Review：登记新 IR；复核当前证据；正式更新 ISSUE 状态并追加事件。
- Revision：记录实际修订事实和建议状态，不得正式更新台账。
- 任何阶段不得删除历史状态或通过改名隐藏状态变化。

## 4. ISSUE 生命周期
新 FR 由 Full Review 登记；新 IR 由 Incremental Review 分配周期内唯一编号并登记。新发现与已有 ISSUE 实质相同，优先复核/关联原记录；独立缺陷才创建新 ISSUE。Revision 完成后只记录事实和建议；下一轮 Incremental Review 复核并更新正式状态。周期结束前检查全部 ISSUE 的最终状态和证据。

## 5. cycle-log.md：周期事件日志
cycle-log.md 回答“这个审查周期经历了什么”，不是 ISSUE 状态历史。每个事件追加记录：
- 时间戳、阶段/轮次和事件类型。
- 工作摘要、主要结果和相关决定。
- 相关 ISSUE 完整 ID。
- 相关报告、计划和证据路径。
- 阻塞、计划偏离、待批准事项和下游交接。

日志只追加，不重写或删除历史事件。更正时追加更正事件并指向原记录。

### 5.1 Cycle Completed 终止事件

当 Incremental Review 依据其周期完成条件正式关闭批次时，必须追加事件类型为 `Cycle Completed` 的终止事件。该事件至少记录：
- 带时区的完成时间。
- 事件类型：`Cycle Completed`。
- 作出判定的 Incremental Review round ID。
- 正式判定报告的相对路径。
- 全部周期完成条件的核验摘要，包括 ISSUE 最终状态、新问题/回归情况、累计变化覆盖和关键验证缺口。
- 明确终止效力：该 Full Review 批次已结束，不得再启动该批次的 Incremental Review 或 Revision；后续项目变化须由用户决定是否启动新的 Full Review 批次。

该事件只能由 Incremental Review 在完成判定后追加；只追加，不得覆盖、删除或撤销。若记录有误，只能追加更正事件并引用原事件，不能移除终止事件或将周期恢复为进行中。

## 6. cycle-log 维护权限
- Full Review：创建日志并记录周期建立、基线、覆盖和正式报告事件。
- Incremental Review：追加本轮变化、ISSUE 复核、正式状态变化和周期判定事件。
- Revision：追加计划批准、执行、验证、偏离和交接事件。
任何阶段均不得借 cycle-log 修改 ISSUE 正式状态。

## 7. 权威边界
| 问题 | 权威来源 |
| --- | --- |
| ISSUE 当前正式状态 | issue-register.md |
| ISSUE 状态变化历史 | issue-register.md |
| Revision 实际执行事实 | revision-report.md |
| Incremental Review 本轮复核 | incremental-review.md |
| 周期轮次和重大事件 | cycle-log.md |
| 当前增量轮次状态快照 | issue-status.md |

禁止将周期日志扩写成 ISSUE 台账，也禁止把 ISSUE 台账变成无轮次顺序的流水账。
