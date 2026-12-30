# 子计划 4：PWA 资源修复实施计划

## 1. 计划目标

本子计划处理当前 Full Review 周期的两个正式 Finding：

- **FR-001（P2）**：Service Worker 的 `CORE_URLS` 包含六个不存在的预缓存资源，导致首次核心预缓存整体失败。
- **FR-010（P3）**：`src/icons/icon-192.png` 实际尺寸为 512×512，与文件名及 Web App Manifest 中声明的 192×192 不符。

本计划只修复上述两项问题，不扩大到其他 PWA 功能或构建流程重构。

## 2. 修订范围

### 2.1 允许修改的项目文件

| 文件 | 对应 Finding | 修改内容 |
|---|---|---|
| `src/sw.js` | FR-001 | 从核心预缓存清单中移除六个不存在的资源路径 |
| `src/icons/icon-192.png` | FR-010 | 从现有 512×512 图标生成实际为 192×192 的 PNG |

### 2.2 明确不修改的内容

- 不修改 `src/manifest.json`；其中 192×192 与 512×512 图标声明已经存在。
- 不修改 `src/icons/icon-512.png`。
- 不修改 `src/reading-progress.js`、`scripts/pwa-inject.js`、`book.toml`、GitHub Actions workflow 或其他项目文件。
- 不改变 Service Worker 的运行时缓存策略、缓存名称、作用域判断及请求处理逻辑。
- 不新增项目依赖、测试框架或构建系统。
- 不处理本计划范围外的 Finding 或非正式建议。

## 3. 实施任务

### 任务 1：修复 Service Worker 核心预缓存清单（FR-001）

1. 检查当前 `src/sw.js` 中的 `CORE_URLS`，并通过项目既有构建流程生成构建产物。
2. 对照构建产物，确认以下六个路径不存在：
   - `./search/index.html`
   - `./search/search-index.js`
   - `./search/swiper.min.js`
   - `./search/swiper.min.css`
   - `./highlight.min.js`
   - `./highlight.min.css`
3. 从 `CORE_URLS` 中删除上述六项，不以虚构文件、占位文件或新增构建步骤替代。
4. 保留其余核心预缓存项目。
5. 保持现有运行时缓存逻辑不变。搜索及语法高亮等资源如由页面按需加载，继续交由现有静态资源运行时缓存机制处理，不将动态或带哈希的资源路径硬编码进核心预缓存清单。
6. 运行 `node --check src/sw.js`，检查 JavaScript 语法。

以下逻辑均不得因本任务而改变：`STATIC_DESTINATIONS`、`isStaticResource()`、`isCacheableResponse()`、`storeResponse()`，以及 Install、Activate、Fetch 事件处理、缓存名称和 scope 判断。

### 任务 2：修复 192×192 PWA 图标（FR-010）

1. 以现有 `src/icons/icon-512.png` 作为唯一源图。
2. 检查源 PNG 的实际尺寸、颜色模式及透明通道。
3. 使用高质量 LANCZOS 重采样生成 `src/icons/icon-192.png`，目标尺寸严格为 192×192。
4. 保留原图构图、完整画面和透明度；不得裁切、拉伸变形或改变图标设计。
5. 不新增项目依赖；图像处理工具仅用于本次生成和验证，不写入项目依赖清单。
6. 验证生成文件的 PNG 格式、实际宽高及 Alpha 通道，并与源图进行视觉核对。
7. 确认 `src/icons/icon-512.png` 未发生变化。

如果源图存在无法在缩放过程中合理保留的特殊构图或透明边界，应停止并报告，不自行改图标设计。

### 任务 3：构建与范围复核

1. 按项目现有 CI 顺序执行：
   - `mdbook build`
   - `node scripts/pwa-inject.js`
2. 检查构建产物中的 `book/sw.js`、`book/manifest.json`、`book/icons/icon-192.png` 和 `book/icons/icon-512.png`。
3. 确认构建产物中的核心预缓存清单不再包含上述六个失效路径，且保留的核心预缓存路径均能在构建产物中找到。
4. 确认构建产物中的 192 图标实际为 192×192，512 图标仍为 512×512，Manifest 声明与实际尺寸一致。
5. 检查最终变更范围严格限于：
   - `src/sw.js`
   - `src/icons/icon-192.png`
6. 对文本变更执行 `git diff --check`，并检查 `git status --short` 与完整 diff，确认没有意外修改。

若当前执行环境没有项目工作副本或缺少 mdBook 等必要工具，必须明确标记相应验证未执行，不得将静态检查描述为构建验证成功，也不得声称已验证 GitHub Actions。

## 4. 停止条件

遇到以下任一情况，应停止实施并向用户报告，不得自行扩大修改范围：

- 开始实施时 `master` 已发生变化，且无法确认计划所依据的目标文件仍符合本计划。
- 保留的核心预缓存资源仍有缺失，而修复需要修改本计划未列出的文件或构建配置。
- 现有图标无法在不裁切、不改变构图的前提下生成合格的 192×192 图标。
- 修复需要修改 Manifest、运行时缓存策略、PWA 注入脚本、构建配置或新增依赖。
- 实际变更超出第 2 节列出的两个文件。

## 5. GitHub 写入与提交

实施前重新读取 `master` 最新 HEAD，并核对两个目标文件的当前版本。若基线或目标内容发生影响本计划判断的变化，先暂停并重新评估。

实施完成并通过可执行的验证后，将两个目标文件作为一个原子变更写入 `master`，提交信息使用：

```text
fix(离线资源): 修复预缓存清单与图标尺寸
```

写入后回读两个文件，核对内容及 Blob SHA，并确认提交只包含计划允许的两个文件。不得 push、创建 PR、合并 PR 或执行其他未获授权的 GitHub 操作。

## 6. 审查状态与后续处理

- 本子计划实施完成不等于 FR-001、FR-010 已正式关闭。
- 不在本次 Revision 中直接修改当前周期的 `issue-register.md` 来标记 Finding 已解决。
- FR-001、FR-010 的修复效果留待后续 Incremental Review 按独立审查流程复核。
- 本计划的归档批准仅授权写入本计划文档，不构成对两个项目文件实施或写入的授权；项目文件实施仍须取得用户明确授权。
