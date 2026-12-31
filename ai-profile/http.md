# Surfboard Profile Syntax

Use with the [generation guide](./index.md).

## [Proxy]

Line format for server-based nodes (integer port 1–65535):

```ini
{name} = {protocol}, {server}, {port}, [positional args...,] key=value, ...
```

Protocol keywords: `direct`, `reject`, `reject-tinygif`, `http`, `https`, `h2-connect`, `socks5`, `socks5-tls`, `shadowsocks` (aliases: `ss`, `custom`), `vmess`, `vless`, `trojan`, `hysteria2`, `tuic-v5`, `anytls`, `snell`, `wireguard`.

### Common Parameters

Check the protocol table for UDP support. Of the options below, `direct` and `wireguard` accept only `block-quic`; `reject` and `reject-tinygif` take none.

| Parameter | Value | Default | Note |
|-----------|-------|---------|------|
| `udp-relay` | `true`/`false` | Per protocol (see tables) | Enables UDP forwarding. |
| `underlying-proxy` | Proxy or group name | - | Reference a named `[Proxy]` or `[Proxy Group]` entry. A node supplied only by `policy-path` cannot be referenced directly here; use its group. Avoid cycles, including through groups. |
| `block-quic` | `off`/`on`/`auto` | `auto` (`off` for `direct`) | In Rule-based mode, `on` blocks UDP/443; `auto` blocks it only if the chain cannot relay UDP. `off` leaves ordinary UDP fallback in effect. |

TLS parameters, valid on TLS-capable protocols (`https`, `h2-connect`, `socks5-tls`, `vmess`+`tls`, `vless`+`tls`, `trojan`, `hysteria2`, `tuic-v5`, `anytls`):

| Parameter | Value | Note |
|-----------|-------|------|
| `skip-cert-verify` | `true`/`false` | Keep verification enabled by default. Setting this to `true` disables certificate checks. |
| `sni` | Server name | Use the server-provided name. `sni=off` is protocol-specific: VMess, Trojan, HTTP(S), SOCKS5 variants, Hysteria2, TUIC and AnyTLS clear the explicit override, so a default name may still be used. |
| `server-cert-fingerprint-sha256` | 64 hex digits per fingerprint | For multiple pins, quote the comma-separated list without spaces. |

### direct / reject

```ini
LocalDirect = direct, block-quic=off
Block = reject
BlockGif = reject-tinygif
```

Built-in policy names usable anywhere without definition: `DIRECT`, `REJECT`, `REJECT-TINYGIF`, `REJECT-DROP`, `REJECT-NO-DROP`. (`REJECT-DROP`/`REJECT-NO-DROP` exist only as built-in names, not definable types.)

### http / https / socks5 / socks5-tls

`https` ≡ `http` + `tls=true`; `socks5-tls` ≡ `socks5` + `tls=true`. Username/password are **positional** (args 4 and 5), not `key=value`.

`http` and `https` use HTTP/1.1 CONNECT and optional Basic proxy authentication.

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| username, password | false | - | Positional, may be quoted. |
| `tls` | false | `false` | Upgrades `http`/`socks5` to the TLS variant. |
| `udp-relay` | false | `false` | Meaningful for socks5 only. |
| TLS params | false | - | Only on TLS variants. |

```ini
ProxyHTTP = http, 192.0.2.1, 8080, username, password
ProxyHTTPS = https, 192.0.2.1, 443, username, password, sni=example.com
ProxySOCKS5 = socks5, 192.0.2.1, 1080, udp-relay=true
```

### h2-connect

`Name = h2-connect, SERVER, PORT[, username, password][, key=value...]`. The proxy connects over TLS with ALPN `h2`. Accepts common TLS options, `underlying-proxy`, and `block-quic`.

| Parameter | Default | Note |
|-----------|---------|------|
| `username`, `password` | Omitted | Supply both for Basic auth. Named values take precedence over credentials after the port. |
| `headers` | Empty | Quote the semicolon-separated `Name:Value` list. Supports `<random-string(n)>` and `<random-string(min-max)>` per CONNECT. Reserved headers such as `Host` and `Proxy-Authorization` cause import errors. |
| `max-streams` | `3` | Positive integer limiting concurrent tunnels per connection. |
| `udp-relay` | `false` | Enable only when the server supports HTTP/2 CONNECT-UDP on the standard MASQUE UDP path. An underlying proxy carries TCP. |

```ini
ProxyH2 = h2-connect, proxy.example, 443, username=user, password=example-password, sni=proxy.example, max-streams=3, udp-relay=true, headers="X-Padding:<random-string(16-32)>;X-Client:Surfboard"
```