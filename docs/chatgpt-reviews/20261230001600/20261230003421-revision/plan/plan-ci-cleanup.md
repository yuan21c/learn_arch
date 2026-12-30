# 子计划 5：CI 清理实施计划

## 1. 计划目标

处理当前 Full Review 周期的正式 Finding：

- **FR-011（P3）**：GitHub Actions workflow 安装 Mermaid CLI，但仓库中没有发现 `mmdc` 调用；现有 Mermaid 图表处理由 `mdbook-mermaid` 负责。

本计划只移除未使用的 Mermaid CLI 安装步骤，不改变现有 Mermaid 预处理机制或 Pages 构建、部署流程。

## 2. 修订范围

### 2.1 允许修改的项目文件

| 文件 | 对应 Finding | 修改内容 |
|---|---|---|
| `.github/workflows/deploy.yml` | FR-011 | 删除 `Install mermaid-cli (mmdc)` 步骤及 `npm install -g @mermaid-js/mermaid-cli` 命令 |

### 2.2 明确不修改的内容

- 保留 `Set up Node.js` 步骤，后续 PWA 注入脚本仍依赖 Node.js。
- 保留 `Install mermaid preprocessor` 步骤及 `mdbook-mermaid`。
- 保留 `Build book`、`Inject PWA files`、Pages artifact 上传和部署步骤。
- 不改变 workflow 触发条件、权限、并发策略、运行环境及其他步骤。
- 不新增依赖、测试框架、构建步骤或替代 Mermaid 工具。
- 不处理本计划范围外的 Finding 或非正式建议。

## 3. 实施任务

### 任务 1：移除未使用的 Mermaid CLI 安装

1. 检查当前 workflow 中的 Mermaid CLI 安装步骤。
2. 删除名称为 `Install mermaid-cli (mmdc)` 的步骤及其 npm 全局安装命令。
3. 保留 Node.js 设置和 `mdbook-mermaid` 安装步骤。
4. 保留后续 mdBook 构建、PWA 注入和 Pages 部署流程。

### 任务 2：验证 workflow

1. 检查 YAML 语法和结构。
2. 确认 workflow 不再安装 Mermaid CLI。
3. 确认 `mdbook-mermaid` 安装仍然存在。
4. 确认 Node.js 设置、mdBook 构建、PWA 注入、artifact 上传及 Pages 部署步骤完整。
5. 条件允许时执行完整 mdBook 构建，并检查 Mermaid 图表相关构建产物。
6. 检查最终差异，确认唯一变更文件为 `.github/workflows/deploy.yml`。

若当前执行环境缺少项目工作副本或必要工具，必须明确标记相应验证未执行，不得推断通过，也不得声称已验证 GitHub Actions 运行结果。

## 4. 停止条件

遇到以下任一情况，应停止实施并向用户报告，不得自行扩大修改范围：

- 开始实施时 `master` 已发生变化，且无法确认目标 workflow 仍符合本计划。
- 发现 Mermaid CLI 存在未被此前搜索覆盖的实际调用或必要用途。
- 删除安装步骤需要修改本计划未列出的文件或构建配置。
- 实际变更超出第 2 节列出的唯一文件。

## 5. GitHub 写入与提交

实施前重新读取 `master` 最新 HEAD，并核对目标文件当前版本。若基线或目标内容发生影响本计划判断的变化，先暂停并重新评估。

实施完成并通过可执行的验证后，将唯一目标文件写入 `master`，提交信息使用：

```text
ci(工作流): 移除未使用的 Mermaid CLI
```

写入后回读文件，核对内容及 Blob SHA，并确认提交只包含计划允许的文件。不得 push、创建 PR、合并 PR 或执行其他未获授权的 GitHub 操作。

## 6. 审查状态与后续处理

- 本子计划实施完成不等于 FR-011 已正式关闭。
- 不在本次 Revision 中直接修改当前周期的 `issue-register.md` 来标记 Finding 已解决。
- FR-011 的修复效果留待后续 Incremental Review 按独立审查流程复核。
- 本计划的归档批准仅授权写入本计划文档，不构成对项目文件实施或写入的授权；项目文件实施仍须取得用户明确授权。
