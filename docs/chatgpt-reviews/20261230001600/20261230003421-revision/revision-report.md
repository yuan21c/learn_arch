# Revision 整体修订报告

## 1. 轮次身份与执行基线

- Full Review 批次：`20261230001600`
- Revision 轮次：`20261230003421`
- 仓库：[`yuan21c/learn_arch`](https://github.com/yuan21c/learn_arch)
- 目标分支：`master`
- Full Review 固定基线：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`
- Revision 实施前最新提交：`899cd9a19bbdb8591e67c05e5ec1cda9258cf269`
- 状态：五份子计划均已归档并完成所授权的项目文件修改；Revision 整体收尾文档已归档。

本轮修订以指定 Full Review 的 11 项正式 Finding 及其五份子计划为输入。修订实施不改变 Full Review 固定基线，也不替代后续 Incremental Review。

## 2. 实施结果

### 子计划 1：DNS 概念与实验

计划：[plan-dns-concepts.md](plan/plan-dns-concepts.md)

- 修改：`src/02-Linux-进阶/27-DNS-与域名解析.md`
- 明确 Stub resolver、Forwarding/caching resolver、Full recursive resolver 与 Authoritative DNS server 的职责边界。
- 校正 `systemd-resolved`、dnsmasq、Unbound、`dig` 相关语义。
- 将实验域名从 `lab.local` 改为 `lab.test`，并补充特殊用途域名说明。
- 项目文件提交：
  - `da1251b02a94f5157dab6420bd70b1677eeadc9f`
  - `cb1c2117530132c752b0c1f3ef37af4408d2eea5`

### 子计划 2：命令与实验可靠性

计划：[plan-command-reliability.md](plan/plan-command-reliability.md)

- 修改：
  - `src/02-Linux-进阶/28-网络排障与服务.md`
  - `src/03-Arch-Linux/40-备份-快照与迁移.md`
  - `src/06-附录/102-命令速查表.md`
- 为 tcpdump 抓包等待增加超时和异常清理逻辑。
- 使用 `sudo tee` 修正 genfstab 输出文件的权限处理。
- 修正 GNU grep 正则表达式。
- 项目文件提交：
  - `5ba2d3d`
  - `cd7eadd`
  - `8818564`

### 子计划 3：课程导航与定位

计划：[plan-course-navigation.md](plan/plan-course-navigation.md)

- 修改：
  - `src/README.md`
  - `src/03-Arch-Linux/34-学习地图与-Wiki-方法.md`
- 明确第四篇属于主要学习路径、第五篇属于按需扩展内容。
- 移除构建后失效的 `SUMMARY.html` 导航链接，改为说明使用 mdBook 侧边栏。
- 将附录章节范围修正为 102–105，并同步相关导航表述。
- 项目文件提交：
  - `3e0e668993d6c7dd10d975b770ac0e3b82978165`
  - `4d76c73236a08db49a85cc77b024846b564dd8fe`

### 子计划 4：PWA 资源修复

计划：[plan-pwa-assets.md](plan/plan-pwa-assets.md)

- 本轮仅实施 FR-001，修改 `src/sw.js`。
- 从核心预缓存清单中移除六个不存在的资源路径，保留其余缓存及 Service Worker 事件处理逻辑。
- FR-010 图标事项未由本轮修改：用户确认仓库中的 `icon-192.png` 已更新为 192×192；该事项留待 Incremental Review 复核。
- 项目文件提交：`e81356d5c6d5486ea8e5655fa39d44405776ddd1`

### 子计划 5：CI 清理

计划：[plan-ci-cleanup.md](plan/plan-ci-cleanup.md)

- 唯一修改：`.github/workflows/deploy.yml`
- 删除未被 workflow/scripts 使用的 Mermaid CLI 安装步骤。
- 保留 Node.js、`mdbook-mermaid`、mdBook 构建、PWA 注入、Pages artifact 上传及部署流程。
- 项目文件提交：`899cd9a19bbdb8591e67c05e5ec1cda9258cf269`

## 3. 计划执行偏离与注意事项

1. FR-010 未实施图标文件修改。用户已明确图标更新完成，要求重新确认而不执行修改；因此本轮只记录该确认，不把它视为正式 Finding 关闭。
2. DNS 子计划产生的两个项目文件提交使用了英文 `DNS` scope，与项目要求的中文 scope 不一致。该偏差如实记录；本轮未重写既有提交历史。
3. 各子计划的项目文件修改均按已确认范围执行。没有擅自扩大到其他教程、配置、依赖或历史文档。

## 4. 验证结果与限制

已完成：
- 各子计划实施后的静态内容复核。
- GitHub 写入后的目标文件回读确认。
- 子计划 5 的 workflow 静态内容检查，确认 Mermaid CLI 安装步骤已移除且 `mdbook-mermaid` 与后续部署步骤保留。
- 本次收尾前核对 `master` 最新提交为 `899cd9a19bbdb8591e67c05e5ec1cda9258cf269`。

尚未执行：
- mdBook 完整构建及构建产物链接检查。
- `src/sw.js` 的 `node --check`、PWA 注入和产物验证。
- tcpdump、genfstab、GNU grep 的实际实验复测。
- workflow YAML 解析器验证及 GitHub Actions 实际运行验证。

因此，本报告只确认修订文件已按计划写入及已完成的静态检查，不宣称上述未执行的构建、实验或 CI 验证通过。

## 5. Finding 后续复核

本轮不修改 `issue-register.md`，不将任何 FR 标记为 Resolved。FR-001 至 FR-011 均应由后续 Incremental Review 基于当前仓库状态逐项复核，并依据证据更新状态。

后续复核重点：
- FR-001：检查预缓存清单与实际构建资源，并验证 Service Worker 安装行为。
- FR-002、FR-006：复核 DNS 角色说明及 `.test` 实验域名表达。
- FR-003、FR-007、FR-008：复核课程导航、README 链接与附录范围。
- FR-004、FR-005、FR-009：复测命令退出条件、权限行为及 grep 表达式。
- FR-010：重新检查仓库图标真实尺寸与 manifest 声明。
- FR-011：验证 workflow 不再安装未使用的 Mermaid CLI，且 Mermaid 图表仍可正常构建。

## 6. 轮次收尾与交接

- 总体修订计划及五份子计划均已归档。
- 本报告完成归档。
- Full Review manifest 与 cycle log 已同步本轮索引和收尾事件。
- `issue-register.md` 保持原状，所有正式 Finding 等待 Incremental Review。
- 本轮没有执行 Incremental Review，没有创建或合并 PR。

**Revision 轮次状态：已完成计划内修订与归档；技术复测及 Finding 状态复核交由后续 Incremental Review。**
