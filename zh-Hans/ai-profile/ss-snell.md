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

### shadowsocks (ss, custom)

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| encrypt-method | true | - | `encrypt-method=` key or positional arg 4. See method list below. |
| password | true | - | `password=` key or positional arg 5. For SS2022 the first Base64 key must decode to 16 bytes (AES-128) or 32 bytes (AES-256). Keep any additional colon-separated identity components. |
| `udp-relay` | false | `false` | |
| `obfs` | false | - | `tls` or `http`. |
| `obfs-host` | false | `cloudfront.net` | Only when obfs set. |
| `obfs-uri` | false | `/` | Only when obfs set. |

Encrypt methods: `aes-128-gcm`, `aes-192-gcm`, `aes-256-gcm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`, `2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `none`. The parser also accepts deprecated stream ciphers (`rc4`, `rc4-md5`, `aes-*-cfb`, `aes-*-ctr`, `bf-cfb`, `camellia-*-cfb`, `salsa20`, `chacha20`, `chacha20-ietf`). Prefer server-supported AEAD methods for new nodes. Never silently change an existing node's method.

```ini
ProxySS = ss, 192.0.2.1, 8000, encrypt-method=chacha20-ietf-poly1305, password=<PASSWORD>, udp-relay=true, obfs=tls, obfs-host=example.com  # TODO: set server and password
ProxySS2022 = ss, 192.0.2.1, 8000, encrypt-method=2022-blake3-aes-256-gcm, password=<BASE64-32-BYTES>  # TODO: set server and key
```

### snell

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| psk | true | - | `psk=` key or positional arg 4. For v6, 12–255 bytes. |
| `version` | false | `1` | Generate 1–6 only. Higher values fall back to v4. v5 selects native UDP for QUIC v1/v2 on a UDP-capable path. |
| `obfs`, `obfs-host` | false | Off, `cloudfront.net` | v1–v3: `http` or `tls`. Official v4/v5 servers: `http` if enabled. Use `tls` for v4 only if the compatible server supports it (e.g. OpenSnell). Omit for v6. |
| `udp-relay` | false | `true` for v5 and v6; `false` otherwise | Effective in v3 and later. |
| `udp-port` | false | Server port | Optional v5 native QUIC UDP port, 1–65535. |
| `mode` | false | `default` | v6 only; must match the server. `unshaped` retains encryption; `unsafe-raw` removes it. |

Omit `reuse` and custom `obfs-uri` from Surfboard Snell policies. With v5, a TCP-only underlay carries framed UDP over TCP. The app can force UDP relay even when `udp-relay=false`. Use v6 `unsafe-raw` only if the user explicitly requests unencrypted transport.

```ini
ProxySnell = snell, 192.0.2.1, 443, psk=<PSK>, version=4, obfs=http, obfs-host=example.com, udp-relay=true  # TODO: set server and PSK
```