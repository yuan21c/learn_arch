# learn_arch Full Review 20261230001600 — Revision 总体计划

> **面向 AI 代理的工作者：** 本计划定义本轮 Revision 的总体范围和执行分解。总体计划获批后，才可编写子计划；每份子计划必须单独获批后才能执行。不得将总体计划批准视为项目修改授权。

**目标：** 修复当前 Full Review 批次登记的 11 项正式 Finding，保持课程现有六篇结构和工程架构不变。

**架构：** 采用五个相互独立、按依赖顺序执行的修订子计划，分别处理 DNS、命令实验、课程导航、PWA 资源和 CI 配置。每个子计划只修改解决其 Finding 所必需的文件，并提供对应验证。

**技术栈：** Markdown、JavaScript Service Worker、PNG 图像资源、GitHub Actions、mdBook；不新增项目依赖或测试框架。

**规格：**
- Full Review：`docs/chatgpt-reviews/20261230001600/full-review.md`
- Finding 台账：`docs/chatgpt-reviews/20261230001600/issue-register.md`
- 固定基线：`docs/chatgpt-reviews/20261230001600/baseline.md`
- Revision 工作流：`.agents/skills/arch-tutorial-revision/SKILL.md`
- Revision 文档规范：`.agents/skills/arch-tutorial-documentation-standards/references/revision-documents.md`

## 全局约束

- 仓库：`yuan21c/learn_arch`；Full Review 批次：`20261230001600`。
- 固定基线 Commit：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`。
- 计划编写时远程 `master` HEAD：`60c658c98dded7d7aacaf36b7c552b0cc8e10d88`。
- 以当前远程 `master` 文件作为修订前内容；固定基线只用于确认 Finding 原始证据。
- 保留 FR-001 至 FR-011 原编号；引用时使用完整标识 `20261230001600 / FR-NNN`。
- 只修改本计划列出的项目文件；不得顺手重构其他章节或工程配置。
- 不修改周期级 `issue-register.md` 的正式状态。
- 不修改 Full Review 冻结材料、其他审查周期、`docs/reviews/` 或无关文档。
- 不新增测试框架、第三方依赖、CI 矩阵或额外构建系统。
- 不把非 Finding 的教学建议或风险观察纳入本轮实施范围。
- 所有实施须在对应子计划单独获批后进行；计划批准不等于项目修改、提交或推送授权。
- 不覆盖、暂存、丢弃或提交用户已有修改。
- 不自动 push；任何 GitHub 写入均须另行取得明确授权。

## 审查重点（Review Focus）

1. **DNS 角色边界：** stub、缓存或上游转发服务不得被描述为从根服务器开始执行完整递归查询。
2. **实验终止条件：** 流量不足以达到指定包数时，抓包实验仍须在确定时间内结束。
3. **命令权限上下文：** 普通用户 shell 执行的重定向不会因前面的 `sudo` 自动提权。
4. **PWA 资源一致性：** 预缓存资源须真实存在；图标声明尺寸须与 PNG 实际像素尺寸一致。
5. **构建与导航一致性：** mdBook 链接须指向实际生成页面；CI 不应安装没有调用方的工具。

---

## 1. 周期身份与修订依据

| 项目 | 值 |
|---|---|
| 仓库 | `yuan21c/learn_arch` |
| Full Review 批次 | `20261230001600` |
| 固定基线分支 | `master` |
| 固定基线 Commit | `99cc1e93a7f95749636f3639d5fa260d8a0bf107` |
| 计划编写时远程 HEAD | `60c658c98dded7d7aacaf36b7c552b0cc8e10d88` |
| Revision 轮次 ID | `20261230003421` |
| Revision 目录 | `docs/chatgpt-reviews/20261230001600/20261230003421-revision/` |

本轮使用当前批次的 `manifest.md`、`baseline.md`、`issue-register.md`、`cycle-log.md`、`full-review.md`、11 项 FR 原始证据及当前远程项目文件。当前周期尚无已完成 Incremental Review 和历史 Revision 轮次；不读取其他 Full Review 周期的历史内容。

### Finding 范围

| Finding | 优先级 | 子计划 | 台账状态 |
|---|---|---|---|
| 20261230001600 / FR-001 | P2 | PWA 资源修复 | 待修复 |
| 20261230001600 / FR-002 | P1 | DNS 概念与实验 | 待修复 |
| 20261230001600 / FR-003 | P2 | 课程导航与定位 | 待修复 |
| 20261230001600 / FR-004 | P2 | 命令与实验可靠性 | 待修复 |
| 20261230001600 / FR-005 | P2 | 命令与实验可靠性 | 待修复 |
| 20261230001600 / FR-006 | P3 | DNS 概念与实验 | 待修复 |
| 20261230001600 / FR-007 | P3 | 课程导航与定位 | 待修复 |
| 20261230001600 / FR-008 | P3 | 课程导航与定位 | 待修复 |
| 20261230001600 / FR-009 | P3 | 命令与实验可靠性 | 待修复 |
| 20261230001600 / FR-010 | P3 | PWA 资源修复 | 待修复 |
| 20261230001600 / FR-011 | P3 | CI 清理 | 待修复 |

## 2. 文件范围与职责

### 2.1 项目文件

项目文件修改范围限定为以下 9 个文件：

| 文件 | 操作 | Finding | 修改职责 |
|---|---|---|---|
| `src/02-Linux-进阶/27-DNS-与域名解析.md` | 修改 | FR-002、FR-006 | 校正解析器角色分类及 DNS 实验域名 |
| `src/02-Linux-进阶/28-网络排障与服务.md` | 修改 | FR-004 | 为 tcpdump 实验提供确定停止条件 |
| `src/03-Arch-Linux/34-学习地图与-Wiki-方法.md` | 修改 | FR-003、FR-008 | 校正第四篇定位和附录范围 |
| `src/03-Arch-Linux/40-备份-快照与迁移.md` | 修改 | FR-005 | 修正 genfstab 文件写入权限示例 |
| `src/06-附录/102-命令速查表.md` | 修改 | FR-005、FR-009 | 修正 genfstab 与 grep 示例 |
| `src/README.md` | 修改 | FR-003、FR-007 | 统一第四篇定位并清理失效导航链接 |
| `src/sw.js` | 修改 | FR-001 | 移除不存在的预缓存资源路径 |
| `src/icons/icon-192.png` | 替换 | FR-010 | 生成真实的 192×192 图标 |
| `.github/workflows/deploy.yml` | 修改 | FR-011 | 移除未使用的 Mermaid CLI 安装步骤 |

### 2.2 Revision 归档文件

归档根目录：`docs/chatgpt-reviews/20261230001600/20261230003421-revision/`

| 文件 | 职责 |
|---|---|
| `revision-plan.md` | 本总体计划 |
| `plan/plan-dns-concepts.md` | DNS 相关修订子计划 |
| `plan/plan-command-reliability.md` | 命令与实验可靠性子计划 |
| `plan/plan-course-navigation.md` | 课程导航与定位子计划 |
| `plan/plan-pwa-assets.md` | PWA 资源修复子计划 |
| `plan/plan-ci-cleanup.md` | CI 清理子计划 |
| `revision-report.md` | 最终修订事实、验证证据和交接报告 |

子计划在总体计划获批后逐份编写；每份子计划单独获批后方可执行。最终仅按 Revision 职责更新当前周期的 `manifest.md` 和 `cycle-log.md`：前者更新 Revision 轮次与文档索引，后者追加事件。不修改其他周期字段。

## 3. 子计划索引与修订方案

### 子计划 1：DNS 概念与实验

**文件：** `src/02-Linux-进阶/27-DNS-与域名解析.md`

**Finding：** `20261230001600 / FR-002`（P1）、`20261230001600 / FR-006`（P3）。

**修改意图：**
1. 明确区分 stub resolver、forwarding/caching resolver、full recursive resolver 和 authoritative DNS server。
2. 准确描述 systemd-resolved 的本机 stub、缓存和验证职责。
3. 准确描述 dnsmasq 的缓存与上游转发行为，不将转发误写为完整递归。
4. 对 Unbound 的递归能力作有条件、准确的描述，避免将产品能力与实际配置混为一谈。
5. 对 ISP DNS 使用面向客户端提供递归查询的上游 DNS 服务等准确表述，不武断推断其内部实现。
6. 将单播实验中的 `lab.local` 改为 `lab.test`，说明 `.local` 的 mDNS 特殊用途。

**验证：**
- 对照 systemd-resolved、dnsmasq、Unbound 官方文档核实角色边界。
- 对照 RFC 6761、RFC 6762 核实 `.test` 和 `.local` 用途。
- 检查表格、解析链路图示、命令、练习和小结的术语一致性。

### 子计划 2：命令与实验可靠性

**文件：**
- `src/02-Linux-进阶/28-网络排障与服务.md`
- `src/03-Arch-Linux/40-备份-快照与迁移.md`
- `src/06-附录/102-命令速查表.md`

**Finding：** `20261230001600 / FR-004`（P2）、`20261230001600 / FR-005`（P2）、`20261230001600 / FR-009`（P3）。

**修改意图：**
1. 为 tcpdump 后台抓包增加明确的超时停止机制。
2. 正确处理超时触发后的预期退出状态，避免 `set -e` 或后续 `wait` 将正常超时误判为实验失败。
3. 确保匹配包不足时实验仍能结束，并同步修正练习说明。
4. 将 genfstab 示例改为具备目标文件写入权限的形式，例如：

   ```bash
   sudo genfstab -U /mnt | sudo tee /mnt/etc/fstab > /dev/null
   ```

5. 第 40 章与第 102 章保持相同的权限说明和命令语义。
6. 将 grep 示例修正为：

   ```bash
   grep -c '^- \[第' src/SUMMARY.md
   ```

**验证：**
- 检查 tcpdump、timeout、wait 的退出行为及 shell 错误处理。
- 在可用环境验证 grep 命令能够匹配章节目录。
- 检查 genfstab 管道与重定向权限上下文。
- 检查三个章节的命令、说明和练习一致性。

### 子计划 3：课程导航与定位

**文件：**
- `src/README.md`
- `src/03-Arch-Linux/34-学习地图与-Wiki-方法.md`

**Finding：** `20261230001600 / FR-003`（P2）、`20261230001600 / FR-007`（P3）、`20261230001600 / FR-008`（P3）。

**修改意图：**
1. 将第四篇“应用、服务与运维”明确纳入主要学习路径，不再整体标记为扩展选读。
2. 第五篇“桌面、多媒体与应用生态”继续保留按学习场景选择学习深度的定位。
3. 统一 README 篇章表、推荐学习顺序表、学习路径说明和第 34 章正文。
4. 不再将 `SUMMARY.md` 当作可发布页面链接；改为使用书籍侧边栏导航查看完整目录等不产生失效链接的表达。
5. 第 34 章同步第四篇和第五篇的定位。
6. 将附录范围由 `102–104` 修正为 `102–105`。

**验证：**
- 对照 README 两张表和第 34 章检查篇章定位。
- 执行 mdBook 构建，确认 README 对应页面不再指向 `SUMMARY.html`。
- 对照 `src/SUMMARY.md` 确认附录范围覆盖第 102–105 章。

### 子计划 4：PWA 资源修复

**文件：** `src/sw.js`、`src/icons/icon-192.png`。

**Finding：** `20261230001600 / FR-001`（P2）、`20261230001600 / FR-010`（P3）。

**修改意图：**
1. 从 `CORE_URLS` 移除已确认不存在的 6 个路径：
   - `./search/index.html`
   - `./search/search-index.js`
   - `./search/swiper.min.js`
   - `./search/swiper.min.css`
   - `./highlight.min.js`
   - `./highlight.min.css`
2. 保留当前运行时缓存机制，不扩展为缓存策略重构。
3. 从现有 512×512 图标生成真实 192×192 PNG，替换 `src/icons/icon-192.png`。
4. 保持 manifest 中现有 192×192 声明，不无必要修改 manifest。
5. 不新增图像处理依赖，使用当前环境可用工具处理图标。

**验证：**
- 对照实际 mdBook 构建产物逐项核对 `CORE_URLS`。
- 确认每个预缓存路径均对应实际存在的构建资源。
- 读取 PNG IHDR，确认两个图标分别为 192×192 和 512×512。
- 检查透明度、比例和图标内容。
- 确认 Service Worker 运行时缓存和 Fetch 逻辑没有无关修改。

### 子计划 5：CI 清理

**文件：** `.github/workflows/deploy.yml`。

**Finding：** `20261230001600 / FR-011`（P3）。

**修改意图：**
1. 删除 `npm install -g @mermaid-js/mermaid-cli` 对应步骤。
2. 保留 `mdbook-mermaid` 安装与现有构建流程。
3. 不引入替代工具，不改变部署权限、触发条件、构建顺序和 Pages 部署步骤。

**验证：**
- 确认 workflow 不再安装 Mermaid CLI。
- 确认 Mermaid 预处理器仍然保留。
- 检查 YAML 结构和 Actions 步骤顺序。
- 通过完整 mdBook 构建及 Mermaid 页面产物检查确认没有误删必要步骤。

## 4. 执行顺序与依赖

| 顺序 | 子计划 | 依赖 | 安排理由 |
|---|---|---|---|
| 1 | DNS 概念与实验 | 无 | 优先处理 P1 概念问题，范围独立 |
| 2 | 命令与实验可靠性 | 无 | 修复可执行性和权限问题，范围独立 |
| 3 | 课程导航与定位 | 无 | 统一学习路径表达，范围独立 |
| 4 | PWA 资源修复 | 无 | 需结合实际构建产物核对资源 |
| 5 | CI 清理 | PWA 修复后进行联合构建 | 最终构建同时验证资源注入与 CI 配置 |

前四项之间没有文件依赖，按上述顺序逐份批准和实施。第五项安排在最后，以便结合最终构建检查 CI 与 PWA 的交付链路。每份子计划单独批准、执行和验收。发现计划外问题时暂停受影响部分，不自动扩大其他子计划范围。

## 5. 总体验证策略

### 5.1 技术验证

| 范围 | 验证内容 | 通过条件 |
|---|---|---|
| DNS | 解析器角色、上游关系、域名后缀 | 概念准确，实验域名语义正确 |
| tcpdump | 超时、信号、退出状态、wait | 流量不足时仍可确定结束 |
| genfstab | sudo 与 tee 权限边界 | 普通用户 shell 下目标文件写入方式正确 |
| grep | GNU grep 正则匹配 | 命令成功执行并得到预期计数 |
| PWA | CORE_URLS 与构建产物 | 所有预缓存资源均存在 |
| 图标 | PNG 实际尺寸 | 192 图标为 192×192，512 图标为 512×512 |
| CI | Mermaid 依赖与 YAML | 不安装未使用 CLI，保留 mdbook-mermaid |

### 5.2 教学验证

逐项检查：
- Why：读者能否理解问题背景和修订动机。
- What：概念、角色、权限和边界是否准确。
- How：命令和实验能否按说明执行。
- Practice/Transfer：练习是否与正文命令和目标一致。
- 小结、自检和参考是否与正文同步。

不为套用模板而增加低价值内容。

### 5.3 跨章节验证

- 第 27 章 DNS 角色和实验域名前后一致。
- 第 28 章 tcpdump 实验与练习一致。
- 第 40 章与第 102 章 genfstab 语义一致。
- 第 102 章 grep 命令与当前 `src/SUMMARY.md` 结构一致。
- README 与第 34 章的第四篇、第五篇定位一致。
- PWA 清单、manifest、图标资源与构建产物一致。
- CI 仍能完成 mdBook、Mermaid 预处理和 Pages artifact 构建。

### 5.4 工程验证

在实际可用的项目工作副本中执行适用检查：

```bash
mdbook build
node scripts/pwa-inject.js
```

检查构建命令退出码、PWA 注入、章节页面、内部链接、资源路径、预缓存资源、Mermaid 页面产物，以及 Git diff 是否仅包含获批范围。无法运行的检查必须在 `revision-report.md` 标记为“未执行”并说明原因，不得用静态推断代替验证结果。

## 6. 总体验收标准

1. 11 项 Finding 均有明确修订尝试记录。
2. 每项修改均映射到对应 Finding 和获批子计划。
3. 9 个项目文件之外没有计划外修改。
4. DNS 角色分类不再混淆 stub、转发/缓存、完整递归和权威解析器。
5. tcpdump 实验具有确定停止条件。
6. genfstab 示例在普通用户 shell 权限上下文中正确。
7. grep 示例可正常执行。
8. README 与第 34 章定位一致，导航链接不再指向不存在页面，附录范围完整。
9. PWA 预缓存清单与实际构建资源一致，图标尺寸符合声明。
10. CI 不再安装未使用的 Mermaid CLI，保留现有 Mermaid 处理流程。
11. 技术、教学、跨章节和工程验证均有实际证据或明确的未执行说明。
12. 最终报告不越权宣布 Finding 已解决；状态建议留待下一轮 Incremental Review 复核。
13. 当前周期 `manifest.md` 和 `cycle-log.md` 按 Revision 职责更新。
14. Full Review 固定基线及冻结文档保持不变。

## 7. 风险、停止条件与变更控制

### 7.1 风险

- tcpdump 原有命令上下文可能包含 `set -e`、后台 PID 或过滤条件，不能机械插入 timeout；子计划须按实际代码块设计完整退出处理。
- PWA 构建资源路径可能随 mdBook 配置或注入脚本变化；必须以当前实际构建产物核对，不能只按 Full Review 基线推断。
- README 导航调整可能影响其他导航描述；只修正本 Finding 直接相关表达。
- 图标缩放可能造成透明边缘或主体比例变化；须实际检查生成图像。
- CI 删除步骤后须确认 Mermaid 处理仍由 `mdbook-mermaid` 完成。

### 7.2 停止条件

遇到以下情况，暂停受影响子计划并说明原因：
- 当前 `master` 与计划编写时快照出现未预期变化。
- 目标文件包含无法确认归属的用户修改。
- 需要修改计划外文件才能达到验收标准。
- 技术证据与 Full Review 原始判断出现实质冲突。
- 需要引入新依赖、改变课程结构或更改验收标准。
- 验证出现回归或无法解释的失败。

任何范围、方案或验收标准调整都必须先展示影响并取得补充批准。

### 7.3 计划外发现

若执行过程中发现新的独立缺陷：
- 记录路径、证据、影响和发现上下文。
- 不将新缺陷合并进现有 FR 编号。
- 不自行修改计划范围。
- 交由后续 Incremental Review 判断是否登记新 IR。

## 8. 完成后的周期交接

本轮完成时：
1. 生成唯一 `revision-report.md`，逐项记录 FR、实际变更、验证证据、未执行检查、残留风险和状态建议。
2. 更新当前周期 `manifest.md` 的 Revision 轮次索引、文档索引和最近事件摘要。
3. 向当前周期 `cycle-log.md` 追加 Revision 事件，记录批准状态、实际执行的子计划、验证、偏离和交接。
4. 不修改 `issue-register.md` 正式状态。
5. 为下一轮 Incremental Review 提供完整交接：Revision 轮次、计划和子计划路径、实际变更、当前 HEAD、验证证据、未解决事项及需要复核的 Finding。

## 9. 总体计划自检

- [x] 每项正式 Finding 均映射到一个子计划。
- [x] 每个项目文件均有明确修改理由。
- [x] 子计划之间的依赖和顺序已明确。
- [x] 技术修改方案与 Full Review 证据一致。
- [x] 每项修改均有可执行验证方向。
- [x] 已覆盖 DNS、权限、终止条件、PWA 资源和构建导航等主要失败模式。
- [x] 排除了非 Finding 建议、无关重构和新增依赖。
- [x] 计划保留固定基线和正式 Finding 权威边界。
- [x] 问题引用均包含 Full Review 批次标识。
- [x] 计划目录和命名符合 Revision 文档规范。

## 10. 批准记录

- 当前状态：总体计划已获用户批准。
- 当前归档：已按用户授权写入 GitHub。
- 下一阶段：逐份编写子计划；每份子计划仍须单独审核批准。
- 本次批准不授权执行子计划、修改项目文件、创建后续提交或推送。
