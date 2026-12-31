# Issue Status — IR-001 — Incremental Review 20270101003118

- Full Review 批次：`20261230001600`
- 固定基线：`99cc1e93a7f95749636f3639d5fa260d8a0bf107`
- 本轮：首次 Incremental Review
- 审查时 HEAD：`76b9ded5e977beb3dabc809efa646e517f7da905`

## 状态快照

| Finding | 优先级 | 本轮状态 | 主要证据 / 残留 |
|---|---:|---|---|
| FR-001 | P2 | 已解决 | 六个不存在的 `CORE_URLS` 路径已删除；剩余核心资源可定位。完整离线产物仍未独立检查。 |
| FR-002 | P1 | 已解决 | DNS 解析角色已拆分为 Stub、转发/缓存、完整递归和权威服务器。 |
| FR-003 | P2 | 已解决 | 第四篇已纳入主要学习路径。 |
| FR-004 | P2 | **部分解决** | 主脚本增加 timeout；后续练习仍使用无超时的 `tcpdump -c 20`，一次请求不保证达到包数上限。 |
| FR-005 | P2 | 已解决 | genfstab 输出改由 `sudo tee` 写入。 |
| FR-006 | P3 | 已解决 | 实验域名改为 `.test`，补充 `.local` 的 mDNS 特殊用途。 |
| FR-007 | P3 | 已解决 | README 不再链接到不会生成的 `SUMMARY.html`。 |
| FR-008 | P3 | 已解决 | 附录范围改为 102–105。 |
| FR-009 | P3 | 已解决 | GNU grep 字符类正则已修正。 |
| FR-010 | P3 | 已解决 | PNG 实际尺寸分别为 192×192 和 512×512，与 manifest 一致。 |
| FR-011 | P3 | 已解决 | 移除 Mermaid CLI 安装；后续 GitHub Actions 构建部署成功。 |

## 统计

- 已解决：10
- 部分解决：1
- 回归：0
- 不再适用：0
- 待验证：0
- 新增 IR：0

## 周期门禁

<badge color="warning">未关闭</badge>

FR-004 尚未完全解决，因此本 Full Review 周期保持开放。未执行的补充运行时验证列于 [incremental-review.md](incremental-review.md) 第 6 节；不得将其误记为已通过。
