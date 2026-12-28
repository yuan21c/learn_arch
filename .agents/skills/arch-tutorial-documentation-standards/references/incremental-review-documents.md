# Incremental Review 轮次文档规范

## 1. 轮次目录
每轮目录：docs/chatgpt-reviews/<cycle-id>/<YYYYMMDDHHmmss>-incremental-review/
必需文件：incremental-review.md（正式报告）、issue-status.md（本轮状态快照）。周期级 issue-register.md 和 cycle-log.md 只位于周期根目录，不得复制第二份权威台账或日志。

## 2. incremental-review.md
记录 cycle ID、round ID、报告状态；Full Review 的 manifest.md、baseline.md、review-design.md、review-framework.md、coverage.md、issue-register.md、cycle-log.md、full-review.md 路径；固定基线 SHA、当前项目快照和 Git 状态；上一轮 incremental-review.md、issue-status.md；上一轮 Revision 的 revision-report.md（若无 Revision，检查并记录）；基线后累计变化和本轮新增变化；历史 ISSUE 复核、新 ISSUE、回归和未决事项；影响分析；验证命令、结果、证据和未执行验证；正式状态变化及依据；覆盖限制、周期完成判断和交接事项。

历史报告是证据来源，不是当前状态的权威替代品，必须依据当前项目证据重新复核。

## 3. issue-status.md
这是当前 Incremental Review 轮次的状态快照，不是跨轮次权威台账。每项记录完整 ISSUE 标识、开始状态、复核后状态、证据变化、状态变化理由、报告章节，以及是否同步更新周期级 issue-register.md。不得用本轮快照覆盖历史轨迹。

## 4. 完成与交接
新 IR 必须在周期级 issue-register.md 分配唯一编号并登记原始证据。历史 ISSUE 正式状态变化必须更新 issue-register.md 当前状态并追加事件，再同步本轮快照。Revision 执行声明须由本轮证据复核。向 cycle-log.md 追加本轮摘要。所有引用携带 cycle ID。
