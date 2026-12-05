---
sidebar_position: 3
---

# 引用远程配置

在某个配置段中使用 `#!include`，可以从远程 Surfboard 或 Surge 配置中引入同名段。下面的本地配置保留自己的通用设置，代理、策略组和规则则跟随上游：

```ini
[General]
dns-server = system

[Proxy]
#!include https://example.com/upstream.conf

[Proxy Group]
#!include https://example.com/upstream.conf

[Rule]
DOMAIN,internal.example.com,DIRECT
#!include https://example.com/upstream.conf
```

- 支持 `[General]`、`[Host]`、`[Proxy]`、`[Proxy Group]`、`[Rule]`、`[Panel]` 和 `[WireGuard <名称>]`。被引用的配置必须有目标段的段名；其他段及上游订阅声明不会插入本地配置。
- 同一行可用逗号分隔多个 URL；URL 本身含逗号时用引号包裹。内容按列出的顺序在指令位置展开。展开后的 `[Rule]` 段中，第一个有效的 `FINAL` 之后的规则不参与匹配。
- `[WireGuard *]` 会引入远端所有 `[WireGuard <名称>]` 段。若与主配置或其他引用提供的段重名，加载时报错。
- 仅支持绝对 HTTP 或 HTTPS URL；不支持本地文件路径或嵌套引用。

同一 URL 只保留一份缓存。后台刷新周期取上游 `#!MANAGED-CONFIG` 的 `interval`（秒），缺省为 24 小时。刷新失败时，之前的有效缓存仍可离线使用。

在手机版的**工具 → 外部资源管理 → 引用配置**中，可以手动刷新或清理未使用的缓存。**更新全部**会一起校验关联的引用，让代理重命名和使用该代理的规则同步生效。刷新会跳过有效 `FINAL` 之后的规则引用。后台同时更新上游配置及其所用的外部资源时，会先校验组合后的配置，再替换离线缓存。备份保留主配置中的 `#!include` 指令；恢复后按需重新下载远程内容。
