---
sidebar_position: 9
---

# Snell

Snell 是由 Surge 团队开发的一种私有代理协议。它旨在轻量且安全。

## 格式

```ini
{proxy name} = snell, {server}, {port}, psk={psk}, version={version}, udp-relay={udp-relay}, obfs={obfs}, obfs-host={obfs-host}, obfs-uri={obfs-uri}
```

## 参数

| 名称           | 值                                                                                                                                                                                                                                                                                                                                                                                               | 是否必填 | 备注                                                                                                                                                                                                                                                                                                                |
|----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| proxy name     | -                                                                                                                                                                                                                                                                                                                                                                                                   | 是      |                                                                                                                                                                                                                                                                                                                     |
| protocol       | snell                                                                                                                                                                                                                                                                                                                                                                                               | 是      |                                                                                                                                                                                                                                                                                                                     |
| server         | -                                                                                                                                                                                                                                                                                                                                                                                                   | 是      | 支持域名和 IP 格式。                                                                                                                                                                                                                                                                                     |
| port           | 0-65535                                                                                                                                                                                                                                                                                                                                                                                             | 是      |                                                                                                                                                                                                                                                                                                                     |
| psk | - | 是 | 用于身份验证的预共享密钥。Snell v6 要求 12–255 字节。 |
| version | 1–6 | 否 | 默认值为 1。版本 6 需要处于 `default` 模式的 v6 服务端。 |
| udp-relay | true<br/>false | 否 | v5 默认开启，其余版本默认关闭。v3 及以上支持。 |
| udp-port | 1–65535 | 否 | 指定 v5 原生 QUIC 的服务端 UDP 端口，默认与主端口相同。 |
| obfs | tls<br/>http | 否 | v5 的 TCP 传输支持 HTTP 混淆；v6 不填写此参数。 |
| obfs-host      | -                                                                                                                                                                                                                                                                                                                                                                                                   | 否     | 默认值: cloudfront.net。仅在指定了 obfs 时适用。                                                                                                                                                                                                                                              |
| obfs-uri       | -                                                                                                                                                                                                                                                                                                                                                                                                   | 否     | 默认值: /。仅在 obfs 为 http 时适用。                                                                                                                                                                                                                                                                |
| underlying-proxy | -              | 否       | 通过一个代理来连接另一个代理（代理链）。值可以是另一个代理名称或策略组名称。参见 [通用参数](/docs/profile-format/proxy#通用参数)。 |

`version=5` 通过 Initial 包识别 QUIC v1/v2，并经原生 UDP 转发到 Snell 服务端。其他 UDP 流量走 TCP 隧道。
普通 UDP 可经过仅支持 TCP 的下层代理。原生 QUIC 需要下层代理支持 UDP，且服务端要开放监听 QUIC 的 UDP 端口。

Surge 官方 `snell-server v5.0.1` 可能把较大的 UDP-over-TCP 回包拆成多个记录，客户端可能收到截短的回包。

## 示例

```ini
# 标准 Snell 代理配置
ProxySnell = snell, 192.0.2.1, 443, psk=yourpsk, version=3, udp-relay=true

# 带有 HTTP 混淆的 Snell 代理配置
ProxySnellObfs = snell, 192.0.2.1, 443, psk=yourpsk, version=2, obfs=http, obfs-host=www.example.com, obfs-uri=/

# 使用原生 QUIC 的 Snell v5
ProxySnellV5 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v5-psk, version=5

# 默认模式的 Snell v6
ProxySnellV6 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v6-psk, version=6, udp-relay=true
```
