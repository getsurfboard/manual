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

### hysteria2

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| `password` | true | - | |
| `download-bandwidth` | false | - | Integer, Mbps. |
| `port-hopping` | false | - | **Semicolon-separated** ranges, quoted: `"1234;5000-6000"`. |
| `port-hopping-interval` | false | - | Seconds. |
| `salamander-password` | false | - | Salamander obfuscation. |
| `gecko-password` | false | - | Gecko obfuscation. Takes precedence over `salamander-password` if both are set. |
| `udp-relay` | false | `true` | |
| TLS params | false | - | |

```ini
ProxyHysteria2 = hysteria2, 192.0.2.1, 443, password=<PASSWORD>, port-hopping="1234;5000-6000", port-hopping-interval=30, sni=example.com  # TODO: set server and password
```

### tuic-v5

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| `uuid` | true | - | **MUST be a valid UUID.** |
| `password` | true | - | |
| `alpn` | false | - | e.g. `h3`. |
| `port-hopping`, `port-hopping-interval` | false | - | Same format as hysteria2. |
| `udp-relay` | false | `true` | |
| TLS params | false | - | |

```ini
ProxyTuic = tuic-v5, 192.0.2.1, 443, uuid=<UUID>, password=<PASSWORD>, alpn=h3  # TODO: set server, UUID and password
```