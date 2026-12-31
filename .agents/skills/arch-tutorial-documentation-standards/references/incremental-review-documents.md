# Incremental Review 轮次文档规范

## 1. 轮次身份与目录
每轮目录：docs/reviews/<cycle-id>/<YYYYMMDDHHmmss>-incremental-review/

必需文件：
- incremental-review.md：本轮正式审查报告。
- issue-status.md：本轮状态快照和复核摘要。

周期级 issue-register.md 与 cycle-log.md 只位于周期根目录，不得在轮次目录复制第二份权威台账或周期日志。每份轮次文档必须显式记录 cycle ID、round ID、固定基线 SHA 和当前项目快照。

## 2. 必读输入
每轮开始时，首先读取周期根目录的 `manifest.md` 并检查 `cycle_status`。仅当值为 `in_progress` 时，才可继续启动本轮；若为 `completed`，必须停止，不得继续该批次或创建新 IR；字段缺失、值无效、与 `cycle-log.md` 的 `Cycle Completed` 事件冲突或无法确认时，暂停并核实，不得推断周期仍开放。

每轮还必须读取周期根目录的 manifest.md、baseline.md、issue-register.md、cycle-log.md；以及相关 review-design.md、review-framework.md、coverage.md、full-review.md。

若本周期已有已完成的 Incremental Review，必须读取最近一次已完成轮次的 incremental-review.md 和 issue-status.md。若尚无已完成的 Incremental Review，必须检查周期目录并记录不存在历史 IR 轮次的核实结果；首次 IR 不得虚构上一轮报告或状态快照，其输入改为本周期八份 Full Review 核心文档、有效 baseline.md 和初始 issue-register.md。

若本周期已有 Revision 轮次，必须读取最近一轮 Revision 的 revision-report.md；若尚无 Revision 轮次，检查周期目录并记录不存在的核实结果，不得伪造历史 Revision。对本轮问题相关的历史修订计划、子计划和其他 revision-report.md 按相关性读取。

历史报告是证据来源，不是当前状态的权威替代品；必须依据当前项目证据重新复核。

## 3. incremental-review.md 必需结构
至少包含：
1. 周期/轮次身份、报告状态、责任阶段和日期。
2. 固定基线 SHA、基线来源、当前 HEAD 和工作区状态。
3. 所有必读输入的路径及读取状态。
4. 基线至当前的累计变化，以及上一轮至当前的新增变化；明确区分两者。
5. 历史 ISSUE 逐项复核、新发现 IR、回归和未决事项。
6. 技术、教学、知识依赖、实践和工程影响。
7. 验证命令、环境、结果、证据路径和未执行验证。
8. 对周期级 ISSUE 正式状态的变更及证据。
9. 覆盖限制、周期是否完成及其逐项依据。
10. 下游 Revision 的处理建议和交接事项。

## 4. issue-status.md 必需字段
这是当前 Incremental Review 轮次的状态快照，不是跨轮次权威台账。

每项至少记录：
- 完整 ISSUE 标识：cycle ID + FR/IR 编号。
- 本轮开始时的台账状态。
- 本轮复核结论和正式状态（如有变化）。
- 本轮新增证据、验证结果和残留影响。
- 状态变化理由及 incremental-review.md 对应章节。
- 是否已同步更新周期级 issue-register.md。

不得只更新 issue-status.md 而遗漏权威台账；不得以快照覆盖历史状态事件。

## 5. ISSUE 台账更新规则
- 新 IR 必须先在周期级 issue-register.md 分配周期内唯一编号并登记原始发现、证据和验收条件。
- 历史 ISSUE 的正式状态变化必须更新 issue-register.md 当前状态并追加状态事件。
- Revision 的执行声明必须由当前项目证据复核后才能成为正式状态。
- 只有 Incremental Review 有权正式裁定 ISSUE 当前状态。
- 本轮快照必须与 issue-register.md 的正式状态一致；不一致时不得宣称完成。

## 6. cycle-log 更新规则
本轮结束时向周期级 cycle-log.md 追加一条事件摘要，记录 round ID、审查范围、主要结果、新 IR/状态变化、关联 ISSUE、报告路径、阻塞和下游交接。不得将完整 ISSUE 状态历史复制进日志。

若本轮满足第 7 节全部周期完成条件，必须在同一轮将 manifest 的 `cycle_status` 更新为 `completed`，并记录 `completed_at`、`completed_by_round`、`completion_report`；随后追加 `Cycle Completed` 终止事件。终止事件至少记录时间戳、事件类型、IR round ID、判定报告路径、完成条件核验摘要和“该批次终止、不得继续启动 IR/Revision”的效力说明。manifest 的最近事件摘要和更新时间必须同步指向该事件。

若本轮未满足周期完成条件，保持 `cycle_status: in_progress`，不得写入完成信息字段或追加 `Cycle Completed` 事件。

## 7. 完成门槛
必读输入已核实；固定基线未改变；累计变化已覆盖；新 IR 已登记；正式状态事件已同步；issue-status 与 issue-register 一致；证据和引用可定位；未执行验证、限制、待批准事项和周期完成结论已记录；cycle-log 已追加本轮摘要。

周期完成时，除报告中记录逐项判定依据外，还必须完成 manifest 终止字段和 `Cycle Completed` 日志事件的同步；两者缺一不得宣称周期已正式关闭。
