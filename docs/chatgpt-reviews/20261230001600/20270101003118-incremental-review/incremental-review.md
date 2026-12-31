# Incremental Review — 20270101003118

## 1. 审查身份

- Full Review 批次：`20261230001600`
- 本轮类型：首次 Incremental Review（IR-001）
- 审查仓库：`yuan21c/learn_arch`
- 分支：`master`
- 固定基线：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`
- 审查时 HEAD：`76b9ded5e977beb3dabc809efa646e517f7da905`
- 本轮目录：`docs/chatgpt-reviews/20261230001600/20270101003118-incremental-review/`

本轮以 Full Review 固定基线为唯一比较基准，对基线之后的累计变化进行复核。由于这是本批次首次 Incremental Review，没有此前 IR 轮次可供比较；Revision 报告用于识别已实施的修订范围，不替代本轮独立证据核验。

## 2. 范围与输入核验

### 2.1 Git 范围

- 基线与当前 HEAD 的比较结果：`ahead_by=29`、`behind_by=0`。
- Merge Base 与固定基线一致。
- 累计变化：29 个提交、29 个文件。
- 未发现需要替代本周期固定基线的更新 Full Review。
- 本轮仅能核验 GitHub 远程 `master`；无法观察用户本地工作区、暂存区或未跟踪文件。

### 2.2 累计变化文件

本轮覆盖了全部 29 个变化文件，包括：
- 三个审查文档规范参考文件及 Full Review、Incremental Review、Revision 三项 SKILL；
- Revision 总体计划、五份子计划及整体报告；
- Full Review 八份核心文档；
- `.github/workflows/deploy.yml`；
- `src/README.md`、DNS、网络排障、学习地图、备份迁移、命令速查等章节；
- `src/sw.js` 及 PWA 图标资源。

本轮没有读取其他 Full Review 周期的审查报告或历史结论。

## 3. 审查方法

1. 重新核对本周期 Incremental Review SKILL、文档规范及本轮允许写入范围。
2. 以固定基线为起点核验累计 Git 变化，并检查首次 IR 的历史轮次情况。
3. 对 FR-001 至 FR-011 逐项追踪修订内容、残留问题和可获得的验证证据。
4. 检查累计变化是否引入新的独立问题，避免把原 Finding 的残留重复登记为新 IR。
5. 形成 Finding 状态建议及周期是否可关闭的判断。

## 4. Finding 状态结论

| Finding | 本轮状态 | 复核结论 |
|---|---|---|
| FR-001 | 已解决 | `src/sw.js` 已删除六个不存在的 `CORE_URLS` 路径；剩余核心资源均可在仓库中定位。完整离线构建产物尚未独立下载检查。 |
| FR-002 | 已解决 | 第 27 章已区分 Stub resolver、Forwarding/caching resolver、Full recursive resolver 和 Authoritative DNS server，并修正相关服务职责描述。 |
| FR-003 | 已解决 | README 与第 34 章已将第四篇定位为主要学习路径的一部分。 |
| FR-004 | **部分解决** | 正文主脚本增加 5 秒 timeout 和退出状态处理，但后续练习仍保留无超时的 `tcpdump -ni lo -c 20 'tcp port 8080'`；单次请求不保证达到 20 个包，仍可能持续等待。 |
| FR-005 | 已解决 | 第 40、102 章已改用 `sudo tee` 完成特权写入。 |
| FR-006 | 已解决 | 实验域名已由 `.local` 改为 `.test`，并补充特殊用途域名说明。 |
| FR-007 | 已解决 | README 已移除指向 `SUMMARY.md` 的失效链接，改为说明通过 mdBook 侧边栏查看目录。 |
| FR-008 | 已解决 | 第 34 章附录范围已更新为 102–105。 |
| FR-009 | 已解决 | grep 正则已修正为 `grep -c '^- \\[第' src/SUMMARY.md`。 |
| FR-010 | 已解决 | 直接读取 PNG IHDR 确认 `icon-192.png` 为 192×192、`icon-512.png` 为 512×512，与 manifest 声明一致。 |
| FR-011 | 已解决 | workflow 已移除未使用的 Mermaid CLI 安装步骤；后续 GitHub Actions 构建和 Pages 部署运行成功。 |

状态统计：
- 已解决：10 项
- 部分解决：1 项
- 回归：0 项
- 不再适用：0 项
- 待验证：0 项（仍存在尚未执行的补充技术验证，详见第 6 节；这些验证缺口不改变本轮基于现有证据作出的 Finding 状态）
- 新增独立 IR：0 项

## 5. FR-004 残留问题

第 28 章主实验脚本已通过 GNU `timeout` 限制后台抓包持续时间，并区分正常达到包数上限、超时和其他异常退出。

但同章后续练习仍使用：

```bash
tcpdump -ni lo -c 20 'tcp port 8080'
```

该命令没有时间上限；实验仅触发一次 HTTP 请求时，不能保证产生 20 个匹配包。因此练习仍保留 Full Review 所指出的无可靠终止条件问题。该残留属于 FR-004 原问题的部分修复，不新建重复 IR。

后续修订应为练习提供有界、可确定退出的抓包方式，并保持命令解释与实验步骤一致。

## 6. 验证证据与限制

### 6.1 已核验的证据

- 累计 Git 变化及固定基线关系已核验。
- FR-001：六个失效预缓存路径已移除；其余核心资源路径可在仓库中定位。
- FR-002、FR-006：DNS 角色和实验域名的修订内容已复核。
- FR-003、FR-007、FR-008：README 与第 34 章的导航、定位和范围文字已复核。
- FR-005、FR-009：命令内容已静态复核。
- FR-010：PNG IHDR 像素尺寸与 manifest 声明一致。
- FR-011：对应 GitHub Actions workflow run（Run ID `52768684417`，Run #55）成功，构建与 Pages 部署步骤完成，未出现 Mermaid CLI 安装步骤。

### 6.2 尚未执行的技术验证

以下验证在 Revision 阶段和本轮均未执行，不应将其表述为已通过：
- 完整 mdBook 构建及构建产物的 PWA 离线资源检查；
- 第 28 章 tcpdump 主实验和练习的实际运行；
- 第 40、102 章 genfstab 写入与 GNU grep 命令的目标环境复测；
- DNS 实验的端到端运行；
- 当前提交状态下重新触发 GitHub Actions 的完整验证。

本轮结论是基于可读取的仓库内容、Git 记录、PNG 文件头和既有 GitHub Actions 运行证据形成的静态/远程复核，不代表完成上述所有运行时测试。

## 7. 新问题检查

对本轮累计变化进行复核，没有发现满足独立性要求、需要新建 IR 的新增问题。FR-004 的练习残留继续归属于原 FR-004，不重复登记。

## 8. 周期状态判断

本轮首次 Incremental Review 已完成审查分析和状态归并，但 Full Review 周期**不能关闭**：

- FR-004 仍为“部分解决”；
- 周期关闭条件尚未满足；
- 不改变 Full Review 固定基线；
- 不因 Revision 文件已实施而自动关闭 Finding。

## 9. 本轮归档范围

本轮归档仅涉及：
- 本目录的 `incremental-review.md` 与 `issue-status.md`；
- 周期根目录的 `manifest.md`、`issue-register.md`、`cycle-log.md`。

未修改教程正文、技能、配置、CI 或其他历史审查材料；未创建或合并 PR。
