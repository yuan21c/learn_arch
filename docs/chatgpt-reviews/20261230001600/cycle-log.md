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
