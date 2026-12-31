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

### vmess

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| `username` | true | - | **MUST be a valid UUID.** |
| `tls` | false | `false` | |
| `ws` | false | `false` | WebSocket transport. |
| `ws-path` | false | `/` | |
| `ws-headers` | false | - | Format: `Key:Value\|Key2:Value2`. VMess and Trojan require exactly one colon per header. |
| `vmess-aead` | false | `true` | |
| `encrypt-method` | false | `aes-128-gcm` | `aes-128-gcm` or `chacha20-ietf-poly1305`. |
| `udp-relay` | false | `false` | |
| TLS params | false | - | When `tls=true` and `sni` empty, SNI falls back to `Host` in `ws-headers`. |

```ini
ProxyVMess = vmess, 192.0.2.1, 443, username=<UUID>, ws=true, tls=true, ws-path=/v2, ws-headers=Host:cdn.example.com|X-Test:demo  # TODO: set server, UUID and headers
```

### trojan

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| `password` | true | - | Non-empty. |
| `ws`, `ws-path`, `ws-headers` | false | `false`, `/`, - | Same as vmess. |
| `udp-relay` | false | `false` | |
| TLS params | false | - | Trojan is always TLS. |

```ini
ProxyTrojan = trojan, 192.0.2.1, 443, password=<PASSWORD>, sni=example.com, ws=true, ws-path=/ws  # TODO: set server and password
```

### anytls

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| password | true | - | `password=` key or positional arg 4. |
| `reuse` | false | `true` | Session reuse. |
| `udp-relay` | false | `true` | |
| TLS params | false | - | |

```ini
ProxyAnyTLS = anytls, 192.0.2.1, 443, password=<PASSWORD>, sni=example.com  # TODO: set server and password
```