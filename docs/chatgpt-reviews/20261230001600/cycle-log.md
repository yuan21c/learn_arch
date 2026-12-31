# Cycle Log

## 2026-12-30 — Full Review 完成

### 基线确认
- 确认本轮仅审查 GitHub `master` 的远程快照。
- 固定 Commit：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`。
- 明确排除本地工作区、暂存区、未跟踪文件和 GitHub 外工作副本。
- 复核时 `master` 仍指向该 SHA。

### 章节覆盖
- 从 `src/SUMMARY.md` 提取 105 篇章节路径。
- 完成 1–105 章第一轮通读。
- 对发现问题的章节重新读取完整正文并针对性复核。
- 检查 README、目录、mdBook 配置、CI、PWA 脚本和资源。

### 工程交付检查
- 检查基线对应 GitHub Actions 运行结果和构建产物。
- 构建与 Pages 部署成功。
- 105 个章节页面均生成。
- 扫描内部链接、锚点和 CSS 本地资源引用。
- 识别 PWA 预缓存清单中的 6 个不存在资源及 README 导航链接失效。

### 技术与跨章节复核
- 验证 DNS 解析器角色与 `.local` 域名语义。
- 分析 tcpdump 后台抓包和 wait 的退出条件。
- 核对 genfstab 重定向权限。
- 复现 grep 正则错误。
- 检查 PWA 图标真实尺寸。
- 检查 Mermaid CLI 是否在 workflow/scripts 中实际调用。
- 复核服务管理、故障处理、容器和打印相关章节边界。

### Finding 归并
- 正式登记 11 项 Finding（FR-001 至 FR-011）。
- 撤销两项证据不足的候选：
  - 第 40 章 rsync exclude 未加引号：不能仅凭未引用就判定会被 shell 展开。
  - 第 8 章 shadow 字段范围：字段顺序与正文描述相符。
- 教学建议与潜在风险独立记录，不计入正式 Finding。

### 结论
- 六篇结构总体合理，无需整体重组。
- 第四篇应纳入主要学习路径。
- 第五篇按场景选择学习深度。
- Full Review 核心文档完成归档。
- 本周期未修改教程正文、项目配置或构建工作流。

## 2026-12-30 — Revision 20261230003421 完成修订与归档

### 计划与实施
- Revision 总体计划及五份子计划均已归档。
- 子计划 1：修订第 27 章 DNS 角色、解析行为及实验域名。
- 子计划 2：修订第 28、40、102 章的抓包等待、fstab 写入权限及 grep 正则。
- 子计划 3：修订 README 与第 34 章的课程导航、篇章定位及附录范围。
- 子计划 4：修订 `src/sw.js` 核心预缓存清单，移除六个不存在的资源路径。
- 子计划 5：从 workflow 删除未使用的 Mermaid CLI 安装步骤，保留 `mdbook-mermaid` 与既有构建部署流程。

### 特别说明
- FR-010 图标未在本轮修改；用户确认仓库图标已更新为 192×192，留待 Incremental Review 复核。
- DNS 子计划的两个项目文件提交使用英文 `DNS` scope，与中文 scope 约定不一致；本轮如实记录，未重写既有提交历史。
- 各子计划完成了静态内容复核及相应 GitHub 回读。
- mdBook 完整构建、PWA 构建产物检查、tcpdump/genfstab/grep 实验复测、workflow YAML 解析和 GitHub Actions 实际运行验证尚未执行。

### 归档与状态
- Revision 整体报告：`20261230003421-revision/revision-report.md`。
- Full Review manifest 已增加 Revision 轮次索引。
- 本日志追加 Revision 收尾记录。
- `issue-register.md` 未修改；FR-001 至 FR-011 均等待后续 Incremental Review 依据证据复核。
- 本轮未执行 Incremental Review，未创建或合并 PR。
- Revision 状态：计划内修订实施与文档归档完成；技术复测及 Finding 状态复核待后续流程处理。


## 2027-01-01 — 首次 Incremental Review（IR-001）完成

### 输入与范围
- Full Review 批次：`20261230001600`。
- 固定基线：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`。
- 审查时 `master` HEAD：`76b9ded5e977beb3dabc809efa646e517f7da905`。
- 基线至 HEAD：29 个提交、29 个变化文件；Merge Base 与固定基线一致。
- 本批次此前没有已完成的 Incremental Review；本轮为首次 IR。
- 本轮仅核验 GitHub 远程 `master`，不代表本地工作区状态。

### 复核结果
- FR-001、FR-002、FR-003、FR-005、FR-006、FR-007、FR-008、FR-009、FR-010、FR-011：已解决。
- FR-004：部分解决。正文主脚本已有 timeout，但后续练习仍保留无超时的 `tcpdump -c 20` 命令。
- 新增独立 IR：0 项；FR-004 残留不重复登记。
- FR-010：通过 PNG IHDR 确认 192 图标为 192×192、512 图标为 512×512。
- FR-011：对应 GitHub Actions Run ID `52768684417`（Run #55）成功，构建与 Pages 部署步骤完成。
- 完整 mdBook/PWA 离线产物检查、tcpdump/genfstab/grep/DNS 实验复测等仍未执行，详见本轮报告。

### 周期判断
- 周期保持开放；FR-004 尚未完全解决。
- 不改变 Full Review 固定基线。
- 本轮没有修改教程、技能、配置或 CI；没有创建或合并 PR。
- 审查报告与状态快照归档于 `20270101003118-incremental-review/`。
- `manifest.md`、`issue-register.md` 与本日志已同步本轮状态。


## 2027-01-01 — 第二次 Incremental Review（IR-002）完成并关闭周期

### 输入与范围
- Full Review 批次：`20261230001600`。
- 固定基线：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`，保持不变。
- 上一轮 IR-001 审查快照 HEAD：`76b9ded5e977beb3dabc809efa646e517f7da905`。
- 本轮审查时远程 `master` HEAD：`97fb39dec1660cdf278c806ebe5755c1e19fd2e6`。
- 固定基线至当前 HEAD：40 个提交、31 个变化文件；Merge Base 与固定基线一致。
- IR-001 快照至当前 HEAD：11 个提交、11 个变化文件。
- 本轮仅审查 GitHub 远程 `master`，不代表本地工作区、暂存区或未跟踪文件状态。

### 复核结果
- FR-001、FR-002、FR-003、FR-005 至 FR-011：维持已解决。
- FR-004：由部分解决更新为已解决。第 28 章练习第 2 题已复用正文限时抓包实验，不再要求无时间上限的独立抓包命令；5 秒超时先触发属于允许结果。
- 新增独立 IR：0 项。
- 已解决 Finding 回归：0 项。
- 新增独立技术/教学问题：未发现。
- 第 28 章实际抓包运行时验证未执行；报告明确记录该限制，不声称动态验证通过。

### 周期关闭
- FR-001 至 FR-011 全部达到已解决状态。
- 不存在未解决、部分解决、回归或待验证的正式 ISSUE。
- 本轮重新审查固定 Full Review 基线至当前 HEAD 的累计变化，并区分 IR-001 之后的新增变化。
- 固定 Full Review 基线保持不变。
- 根据上述证据，Full Review 批次 `20261230001600` 的修订—增量审查周期正式标记为**已完成**。

### 归档与同步
- 本轮报告：`20270101010906-incremental-review/incremental-review.md`。
- 本轮状态快照：`20270101010906-incremental-review/issue-status.md`。
- `issue-register.md` 已将 FR-004 更新为已解决并追加正式状态事件。
- `manifest.md` 已添加 IR-002 索引并更新周期状态。
- 未修改教程、SKILL、配置、CI 或其他历史审查材料；未移动、复制或删除历史文档。
- 本周期关闭；后续如需审查新变化，应由用户决定是否启动新的 Full Review，不自动建立新基线。

## 2027-01-01T01:09:06+08:00 — Cycle Completed

- 完成时间：2027-01-01T01:09:06+08:00。
- 事件类型：`Cycle Completed`。
- 判定轮次：`IR-002`。
- 正式判定报告：`20270101010906-incremental-review/incremental-review.md`。
- 周期完成条件核验摘要：
  - FR-001 至 FR-011 全部为已解决；不存在未解决、部分解决、回归或待验证的正式 ISSUE。
  - 本轮新增独立 IR 为 0；已解决 Finding 回归为 0；未发现新增独立技术/教学问题。
  - IR-002 重新检查固定 Full Review 基线至审查时远程 `master` HEAD 的累计变化，并区分 IR-001 之后的新增变化；固定基线保持不变。
  - 第 28 章抓包运行时验证及部分历史实验复测未执行；IR-002 报告明确披露该限制，不声称动态验证通过。
- 终止效力：Full Review 批次 `20261230001600` 已结束，不得再启动该批次的 Incremental Review 或 Revision；后续项目变化须由用户决定是否启动新的 Full Review 批次。
- 补录说明：IR-002 的完成判定发生于上述完成时间；由于本次审查执行时 SKILL 尚未定义终止标记，本事件于 2027-01-01T01:41:47+08:00 按新增 SKILL 要求追溯补录。本次仅补齐周期终止记录，不构成新的 Incremental Review，不改变既有审查结论。
