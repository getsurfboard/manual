---
sidebar_position: 0
---

# HTTP, HTTPS, and HTTP/2 CONNECT

Surfboard supports three proxy types that tunnel traffic with HTTP CONNECT.

| Type | Transport to the proxy | Traffic |
|------|------------------------|---------|
| `http` | HTTP/1.1 over TCP | TCP |
| `https` | HTTP/1.1 over TLS | TCP |
| `h2-connect` | HTTP/2 over TLS, with ALPN `h2` | TCP and optional UDP |

All three types support optional Basic proxy authentication. For `http` and `https`, place the username and password after the port. For `h2-connect`, you can also use `username=` and `password=`. Named credentials take precedence over positional credentials.

## Examples

```ini
[Proxy]
ProxyHTTP = http, 192.0.2.1, 8080, user, example-password
ProxyHTTPS = https, 192.0.2.1, 443, user, example-password, sni=proxy.example.com
ProxyH2 = h2-connect, proxy.example, 443
ProxyH2UDP = h2-connect, proxy.example, 443, username=user, password=example-password, max-streams=3, udp-relay=true, headers="X-Client:Surfboard;X-Padding:<random-string(16-32)>"
```

## Parameters

| Parameter | Default | Notes |
|-----------|---------|-------|
| Server and port | Required | Supports hostnames and IP addresses. Use a port from 1 to 65535. |
| `skip-cert-verify` | `false` | Applies to `https` and `h2-connect`. |
| `sni` | Proxy hostname | Applies to `https` and `h2-connect`. Set a name if the certificate uses a different hostname. |
| `server-cert-fingerprint-sha256` | System certificate validation | Pins a TLS certificate using 64 hex characters. Quote a comma-separated list of pins. |
| `underlying-proxy` | Direct connection to the proxy | Connect through a proxy or proxy group. See [common parameters](/docs/profile-format/proxy#common-parameters). |
| `headers` | Empty | Applies to `h2-connect`. Separate `Name:Value` entries with a semicolon and quote the whole value. `<random-string(n)>` and `<random-string(min-max)>` expand to URL-safe characters for each CONNECT. |
| `max-streams` | `3` | Applies to `h2-connect`. Sets the maximum number of concurrent tunnels per connection, subject to the server's limit. |
| `udp-relay` | `false` | Applies to `h2-connect`. Set to `true` when the server supports HTTP/2 CONNECT-UDP. |

## UDP over HTTP/2

The proxy must advertise Extended CONNECT and accept CONNECT-UDP at the standard MASQUE UDP path. The client sends each UDP datagram in a capsule over the TLS/TCP connection to the proxy. The proxy sends it to the destination over UDP. An underlying proxy therefore only needs to carry TCP. [RFC 8441](https://www.rfc-editor.org/rfc/rfc8441.html) · [RFC 9298](https://www.rfc-editor.org/rfc/rfc9298.html)
