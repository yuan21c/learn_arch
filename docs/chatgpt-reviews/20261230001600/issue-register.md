# Issue Register

## 1. 状态说明

以下 Finding 均针对基线 `99cc1e93a7f95749636f3639d5fa260d8a0bf107`。首次 Incremental Review（`20270101003118`）已依据固定基线与累计变化完成复核；当前状态以本节状态表为准。

## 2. 正式 Findings

### FR-001 — PWA 核心预缓存清单包含不存在的资源

- 优先级：P2
- 位置：`src/sw.js` 的 `CORE_URLS`
- 证据：清单包含 `search/index.html`、`search/search-index.js`、`search/swiper.min.js`、`search/swiper.min.css`、`highlight.min.js`、`highlight.min.css` 六个不存在于构建产物的路径；构建产物实际采用根目录搜索资源及带哈希文件名的高亮资源。
- 根因：预缓存资源清单与当前 mdBook 构建产物不一致。
- 影响：`cache.addAll(CORE_URLS)` 中任一请求失败会导致该批预缓存整体拒绝。Service Worker 捕获异常后仍可继续激活；Fetch 事件中的运行时缓存机制仍可能缓存访问过的资源。因此准确影响是首次核心预缓存失败，离线可用范围依赖此前访问记录，而非整个离线功能必然完全失效。
- 建议：使预缓存清单与实际构建产物一致，并增加资源存在性验证。
- 状态：已解决（IR-001，2027-01-01）

### FR-002 — DNS 解析器角色分类混淆

- 优先级：P1
- 位置：第 27 章 DNS 角色分类及 systemd-resolved 说明
- 证据：表格将 systemd-resolved、dnsmasq、unbound 和 ISP DNS 一并列为递归解析器；正文又将 systemd-resolved 描述为 stub 与“递归/缓存”角色。systemd-resolved 官方定位为缓存、验证型 stub resolver；dnsmasq 可从缓存回答或转发给真正的递归 DNS 服务器。
- 根因：没有区分本机 stub/转发/缓存解析器与执行完整递归查询的解析器。
- 影响：学习者可能错误理解本机解析链路和递归解析器的职责，影响后续 DNS 架构判断。
- 建议：按 stub、forwarding/cache、full recursive resolver 区分角色，并准确描述上游转发关系。
- 参考：https://www.freedesktop.org/software/systemd/man/latest/systemd-resolved.service.html ；https://thekelleys.org.uk/dnsmasq/docs/dnsmasq-man.html
- 状态：已解决（IR-001，2027-01-01）

### FR-003 — 第四篇课程定位与主要学习路径目标冲突

- 优先级：P2
- 位置：`src/README.md`、第 34 章
- 证据：README 将第四篇标记为“扩展选读”，学习顺序表沿用该定位；第 34 章称篇四可以按工作需要单独阅读。
- 根因：课程导航仍保留与已确认课程目标不一致的选读定位。
- 影响：学习者可能跳过应用、服务与运维这一主要能力路径。
- 建议：调整定位和学习顺序说明，明确第四篇属于主要学习路径；不需要重构篇章。
- 状态：已解决（IR-001，2027-01-01）

### FR-004 — tcpdump 实验缺少可靠的终止条件

- 优先级：P2
- 位置：第 28 章
- 证据：示例使用 `tcpdump -c 20`，随后等待后台进程退出；单次 HTTP 请求不保证产生 20 个匹配包。
- 根因：练习把达到固定包数当作必然发生的退出条件，却未保证流量数量。
- 影响：匹配包不足时，后台抓包进程不会按预期结束，后续 `wait` 可能持续等待。
- 建议：采用与实验流量相匹配的终止方式，或增加明确的超时/停止机制。
- 参考：https://www.tcpdump.org/manpages/tcpdump.1.html
- 状态：已解决（IR-002，2027-01-01）

### FR-005 — genfstab 示例的重定向权限处理不正确

- 优先级：P2
- 位置：第 40、102 章
- 证据：`sudo genfstab -U /mnt > /mnt/etc/fstab` 中，`sudo` 只提升 genfstab 进程权限；普通用户 shell 自己处理 `>` 重定向。
- 根因：示例未说明需要在 root shell 中执行重定向。
- 影响：普通用户上下文下无法创建或覆盖目标文件，命令失败。
- 建议：使用具备权限的写入方式（例如通过 sudo tee），或明确要求在 root shell 中执行。
- 参考：https://www.gnu.org/software/bash/manual/bash.html#Redirections
- 状态：已解决（IR-001，2027-01-01）

### FR-006 — DNS 单播实验使用 .local 域名

- 优先级：P3
- 位置：第 27 章 DNS 实验
- 证据：使用 `lab.local` 作为单播 DNS 测试域名。`.local` 被 RFC 6762 保留用于 Multicast DNS。
- 根因：实验域名未避开具有特殊协议语义的后缀。
- 影响：在启用 mDNS 的系统环境中，查询路径和结果可能与普通单播 DNS 实验预期不同；直接指定 DNS 服务器查询并不意味着命令必然失败。
- 建议：改用适合实验的专用测试域名，并解释 `.local` 的 mDNS 用途。
- 参考：https://www.rfc-editor.org/rfc/rfc6762
- 状态：已解决（IR-001，2027-01-01）

### FR-007 — README 的 SUMMARY 链接指向不存在的构建页面

- 优先级：P3
- 位置：`src/README.md`
- 证据：相对链接指向 `SUMMARY.md`；mdBook 将 Markdown 相对链接转换为 HTML 路径，而 SUMMARY 是导航源文件，不会生成对应的 `SUMMARY.html`。构建产物扫描确认目标页面不存在。
- 根因：把导航源文件当作可发布页面链接。
- 影响：部署后该导航链接失效。
- 建议：链接到实际存在的课程入口或移除该链接。
- 参考：https://rust-lang.github.io/mdBook/
- 状态：已解决（IR-001，2027-01-01）

### FR-008 — 第 34 章附录范围遗漏第 105 章

- 优先级：P3
- 位置：第 34 章
- 证据：正文将附录范围写为 102–104；目录实际包含 102–105。
- 根因：新增第 105 章后范围说明未同步。
- 影响：附录范围描述不完整。
- 建议：同步为 102–105。
- 状态：已解决（IR-001，2027-01-01）

### FR-009 — 第 102 章 grep 示例正则表达式错误

- 优先级：P3
- 位置：第 102 章
- 证据：示例 `grep -c '^- \\[第' src/SUMMARY.md` 在 GNU grep 下报告 `Unmatched [`；对照测试中去掉多余反斜杠后可正常匹配。
- 根因：字符类起始符前的转义层级多了一层。
- 影响：复制执行示例会失败。
- 建议：修正正则并在目标 shell/grep 环境中验证。
- 状态：已解决（IR-001，2027-01-01）

### FR-010 — PWA 图标实际尺寸与 manifest 声明不一致

- 优先级：P3
- 位置：`src/manifest.json`、`src/icons/icon-192.png`、`src/icons/icon-512.png`
- 证据：两个 PNG 的 Git blob SHA 相同；直接读取 PNG IHDR 得到二者均为 512×512，而 manifest 对 192 图标声明 192×192。
- 根因：192 图标资源实际内容未按声明尺寸生成。
- 影响：资源元数据与实际像素尺寸不一致，可能影响依赖尺寸声明的图标选择与适配。
- 建议：提供真实 192×192 资源，或调整资源与 manifest 声明使其一致。
- 状态：已解决（IR-001，2027-01-01）

### FR-011 — CI 安装了未使用的 Mermaid CLI

- 优先级：P3
- 位置：`.github/workflows/deploy.yml`
- 证据：workflow 安装 Mermaid CLI，但仓库 workflow/scripts 中未发现 `mmdc` 调用；页面 Mermaid 渲染由 mdBook Mermaid 相关机制完成。
- 根因：CI 安装步骤遗留或与当前渲染方案不一致。
- 影响：增加无必要的依赖安装和构建开销，并使工作流职责不够清晰。
- 建议：确认无其他隐式用途后移除该安装步骤；不引入替代工具。
- 状态：已解决（IR-001，2027-01-01）

## 3. 汇总

| 优先级 | 数量 |
|---|---:|
| P1 | 1 |
| P2 | 4 |
| P3 | 6 |
| **合计** | **11** |

## 4. 教学改进建议（非 Finding）

1. 第 104 章指出自测不能替代真实项目，但目前主要建议学习者自行完成项目，缺少具体任务、交付物和验收条件。可在现有附录中增加一个可选综合实践，不新增章节或项目管理体系。
2. 第 104 章三条路线宜明确为不同使用场景的专业化路线，不替代完整课程路径。

## 5. 风险观察（非 Finding）

CI 使用未固定版本的 mdBook 和预处理器，存在上游版本变化导致构建结果变化的风险。本轮构建成功，没有证据证明该风险已经造成故障，因此不登记为正式 Finding。


## 6. Incremental Review 状态记录

### IR-001 — 首次增量审查（2027-01-01）

- 报告：[incremental-review.md](20270101003118-incremental-review/incremental-review.md)
- 状态快照：[issue-status.md](20270101003118-incremental-review/issue-status.md)
- 固定基线：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`
- 审查时 HEAD：`76b9ded5e977beb3dabc809efa646e517f7da905`
- 状态：FR-001、FR-002、FR-003、FR-005、FR-006、FR-007、FR-008、FR-009、FR-010、FR-011 已解决；FR-004 部分解决。
- 新增独立 IR：0 项。FR-004 的后续练习残留仍归属 FR-004，不重复登记。
- 周期状态：保持开放；FR-004 未完全解决。
- 说明：状态根据本轮远程静态复核、PNG IHDR 和既有 GitHub Actions 成功运行记录确定。报告明确列出尚未执行的补充运行时验证。


## 7. IR-002 状态复核与正式状态事件（2027-01-01）

本轮第二次 Incremental Review（`20270101010906`）重新审查了固定基线至当前远程 `master` 的全部累计变化，并复核了 FR-001 至 FR-011。完整证据与验证限制见：

`20270101010906-incremental-review/incremental-review.md`

### FR-004 正式状态变更

- 完整 ID：`20261230001600 / FR-004`
- 轮次：`20270101010906`（IR-002）
- 原状态：部分解决
- 新状态：已解决
- 时间：2027-01-01 01:09:06 +08:00
- 证据来源：当前远程文件 `src/02-Linux-进阶/28-网络排障与服务.md`；Revision 报告 `20270101003850-revision/revision-report.md`；教程修订 Commit `c388aaf20155354d342469ffeaa8e9ae85d28472`。
- 变更理由：练习第 2 题已改为复用正文的限时抓包实验，不再要求无时间上限的独立抓包命令；5 秒超时先触发被明确说明为允许结果。原 Finding 所描述的练习终止条件缺陷已消除。
- 复核结论：已解决。实际抓包运行时验证未执行；本状态仅确认原 Finding 的文档问题已修复，不声称动态实验通过。
- 报告路径：`20270101010906-incremental-review/incremental-review.md` 第 4.4 节。

### 本轮完整状态汇总

- FR-001、FR-002、FR-003、FR-005 至 FR-011：维持已解决。
- FR-004：由部分解决更新为已解决。
- 新增独立 IR：0 项；回归：0 项；其他未解决残留：0 项。
- 周期状态：全部正式 ISSUE 均已解决，满足关闭条件，周期标记为已完成。
