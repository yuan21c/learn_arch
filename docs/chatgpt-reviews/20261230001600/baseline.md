# Review Baseline

## 1. 固定快照

| 项目 | 值 |
|---|---|
| 仓库 | `https://github.com/yuan21c/learn_arch` |
| 分支 | `master` |
| Commit | `99cc1e93a7f95749636f3639d5fa260d8a0bf107` |
| 提交时间 | 2026-12-29 14:35:43 UTC |
| Git tree | `3ea940ebdfe2d5e087ff9b7eb463ea8506acc1d0` |
| 基线确认 | 2026-12-30（本轮审查期间） |

基线 Commit 在审查开始与复核时均为 `master` HEAD。审查对象是该 Commit 的已提交文件树。

## 2. 快照边界

包含：
- 固定 Commit 中全部已提交文件；
- `src/SUMMARY.md` 所列 105 篇课程章节；
- 与该 Commit 对应的 GitHub Actions 构建和部署产物。

不包含：
- 本地工作区及本地未提交状态；
- 暂存区、未跟踪文件；
- GitHub 外部的工作副本；
- 基线之后 `master` 的任何变更。

## 3. 可复现性

Commit SHA 唯一标识本轮代码与文档快照。复核者应检出该 SHA，而不是直接使用未来的 `master` HEAD。

## 4. 构建验证边界

基线对应的 GitHub Actions 构建和 Pages 部署成功。检查了 Actions 构建产物；没有本地仓库克隆，因此未声称运行过本地 mdBook build 或本地项目测试。

CI 成功仅证明工作流中的构建与部署步骤完成，不证明预缓存列表、所有链接或所有运行时行为正确。

## 5. 外部证据

关键技术判断参考：
- systemd-resolved 手册：https://www.freedesktop.org/software/systemd/man/latest/systemd-resolved.service.html
- dnsmasq 手册：https://thekelleys.org.uk/dnsmasq/docs/dnsmasq-man.html
- RFC 6762（Multicast DNS）：https://www.rfc-editor.org/rfc/rfc6762
- GNU Bash 重定向文档：https://www.gnu.org/software/bash/manual/bash.html#Redirections
- tcpdump 手册：https://www.tcpdump.org/manpages/tcpdump.1.html
- mdBook 文档：https://rust-lang.github.io/mdBook/
- MDN Cache.addAll：https://developer.mozilla.org/en-US/docs/Web/API/Cache/addAll
- web.dev Cache API：https://web.dev/articles/cache-api-quick-guide

外部资料用于验证技术行为；项目文件和构建产物仍是判断本仓库现状的直接证据。
