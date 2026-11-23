---
sidebar_position: 0
---

# HTTP、HTTPS 和 HTTP/2 CONNECT

Surfboard 支持三种使用 HTTP CONNECT 建立隧道的代理。

| 类型 | 到代理的传输 | 转发流量 |
|------|--------------|----------|
| `http` | TCP 上的 HTTP/1.1 | TCP |
| `https` | TLS 上的 HTTP/1.1 | TCP |
| `h2-connect` | TLS 上的 HTTP/2，ALPN 为 `h2` | TCP 和可选的 UDP |

三种类型都支持可选的 Basic 代理认证。`http` 和 `https` 在端口后按位置填写用户名和密码。`h2-connect` 也支持 `username=` 和 `password=`，具名参数优先。

## 示例

```ini
[Proxy]
ProxyHTTP = http, 192.0.2.1, 8080, user, example-password
ProxyHTTPS = https, 192.0.2.1, 443, user, example-password, sni=proxy.example.com
ProxyH2 = h2-connect, proxy.example, 443
ProxyH2UDP = h2-connect, proxy.example, 443, username=user, password=example-password, max-streams=3, udp-relay=true, headers="X-Client:Surfboard;X-Padding:<random-string(16-32)>"
```

## 参数

| 参数 | 默认值 | 说明 |
|------|--------|------|
| 服务器和端口 | 必填 | 支持域名和 IP 地址。端口范围为 1–65535。 |
| `skip-cert-verify` | `false` | 适用于 `https` 和 `h2-connect`。 |
| `sni` | 代理域名 | 适用于 `https` 和 `h2-connect`。证书使用其他域名时，填写对应域名。 |
| `server-cert-fingerprint-sha256` | 系统证书校验 | 使用 64 位十六进制字符固定 TLS 证书。多个指纹用逗号分隔，将整个值加引号。 |
| `underlying-proxy` | 直连代理服务器 | 通过另一个代理或策略组连接服务器。参见[通用参数](/docs/profile-format/proxy#通用参数)。 |
| `headers` | 空 | 适用于 `h2-connect`。用分号分隔多个 `名称:值`，将整个值加引号。`<random-string(n)>` 和 `<random-string(min-max)>` 为每次 CONNECT 生成 URL 安全的随机字符。 |
| `max-streams` | `3` | 适用于 `h2-connect`。限制每条连接上的并发隧道数，实际数量还受服务端限制。 |
| `udp-relay` | `false` | 适用于 `h2-connect`。服务端支持 HTTP/2 CONNECT-UDP 时可设为 `true`。 |

## HTTP/2 上的 UDP

服务端需要声明支持 Extended CONNECT，并在标准 MASQUE UDP 路径接受 CONNECT-UDP。客户端将每个 UDP 数据报装入 capsule，经 TLS/TCP 连接发给代理。代理再通过 UDP 把数据报发给目标。因此底层代理只需支持 TCP。[RFC 8441](https://www.rfc-editor.org/rfc/rfc8441.html) · [RFC 9298](https://www.rfc-editor.org/rfc/rfc9298.html)
