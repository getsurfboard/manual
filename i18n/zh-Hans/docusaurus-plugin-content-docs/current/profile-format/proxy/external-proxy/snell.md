---
sidebar_position: 9
---

# Snell

Snell 是 Surge 团队开发的加密代理协议。Surfboard 支持版本 1 至 6。
Surge 专用参数及服务端下载请参阅 [Surge Snell 手册](https://manual.nssurge.com/policies/snell.html)。

## 格式

```ini
Name = snell, <server>, <port>, psk=<psk>[, version=<version>][, parameter=value, ...]
```

## 参数

| 参数 | 必填 | 说明 |
| --- | --- | --- |
| `server`、`port` | 是 | 服务端的域名或 IP 地址，以及端口（1–65535）。 |
| `psk` | 是 | 与服务端一致的非空预共享密钥。Snell v6 要求 12–255 字节。旧配置也可在第四个字段直接填写密钥。 |
| `version` | 否 | 1–6，默认为 1。建议明确填写服务端支持的版本。 |
| `udp-relay` | 否 | Surfboard 在 v5 和 v6 默认开启，其他版本默认关闭。适用于 v3 及以上。 |
| `udp-port` | 否 | 指定 v5 原生 QUIC 的服务端 UDP 监听端口（1–65535）。默认与主端口相同。 |
| `mode` | 否 | 仅支持 v6：`default`、`unshaped` 或 `unsafe-raw`，默认为 `default`。 |
| `obfs` | 否 | v1–v3 可用 `http` 或 `tls`。使用官方 v4/v5 服务端时，如需混淆请选择 `http`。连接 OpenSnell 等兼容 v4 服务端时，Surfboard 也支持 `tls`。v5 的混淆仅用于 TCP 传输。v6 请省略。 |
| `obfs-host` | 否 | 混淆握手使用的主机名，默认为 `cloudfront.net`。 |
| `underlying-proxy` | 否 | 用来连接 Snell 服务端的代理或策略组。参见 [通用参数](/docs/profile-format/proxy#通用参数)。 |

Surge 还支持配置 `reuse` 和自定义 HTTP `obfs-uri`。Surfboard 不应用这两个选项，HTTP 混淆使用 `/`。

## UDP 转发与 Snell v5

Surge 在 v3 及以上自动开启 UDP 转发。Surfboard 在 v5 和 v6 默认开启，可用 `udp-relay=false` 关闭，
但应用中的「强制开启 UDP 转发」会覆盖此设置。
v3 和 v4 需要配置 `udp-relay=true` 才开启。

Surfboard 根据 Initial 数据报识别 QUIC v1/v2，能经 UDP 到达服务端时自动使用 Snell v5 的原生 UDP 监听端口。
其他 UDP 流量，以及经过仅支持 TCP 的下层代理时的所有 UDP 流量，都走 TCP 隧道。
`udp-port` 只改变 v5 原生 QUIC 的监听端口。

使用 v5 UDP-over-TCP 时，数据报连同 Snell 报头必须能放进一个 16,383 字节的记录。
Surfboard 会丢弃超长的上行数据报并保持隧道。Surge 官方 `snell-server v5.0.1` 可能把较大的回包拆成多个记录，
客户端可能收到截短的回包。

## Snell v6 模式

Snell v6 没有 QUIC Proxy Mode，也不使用旧版混淆。它根据 PSK 派生传输配置。
Surfboard 支持 [Surge](https://manual.nssurge.com/policies/snell.html#mode) 和
[sing-box](https://sing-box.sagernet.org/zh/configuration/outbound/snell/#mode) 文档中的三种模式。
客户端与服务端的模式必须一致。在 `version=1` 至 `5` 的策略中填写 `mode` 会导致配置错误。

| 模式 | 行为 |
| --- | --- |
| `default` | 加密，并使用 PSK 派生的流量整形。省略 `mode` 时使用。 |
| `unshaped` | 保留加密，关闭流量整形。 |
| `unsafe-raw` | 不加密传输流量，也不做流量整形。仅用于调试或已有加密的隧道内。 |

`dns-ip-preference` 和 `listen` 多地址监听是 Surge 的服务端配置项。

## 示例

```ini
# 标准 Snell 代理配置
ProxySnell = snell, 192.0.2.1, 443, psk=yourpsk, version=3, udp-relay=true

# 带有 HTTP 混淆的 Snell 代理配置
ProxySnellObfs = snell, 192.0.2.1, 443, psk=yourpsk, version=2, obfs=http, obfs-host=www.example.com

# 使用原生 QUIC 的 Snell v5
ProxySnellV5 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v5-psk, version=5

# 默认模式的 Snell v6
ProxySnellV6 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v6-psk, version=6

# 保留加密、不做流量整形的 Snell v6
ProxySnellV6Unshaped = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v6-psk, version=6, mode=unshaped
```
