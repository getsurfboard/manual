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

### wireguard

`[Proxy]` line only references a `[WireGuard <name>]` section:

```ini
[Proxy]
ProxyWG = wireguard, section-name = HomeServer

[WireGuard HomeServer]
private-key = <BASE64>  # TODO: insert the client private key locally
self-ip = 192.0.2.2
mtu = 1280
peer = (public-key = <BASE64>, allowed-ips = "0.0.0.0/0, ::/0", endpoint = example.com:51820, keepalive = 25)  # TODO: set peer public key and endpoint
```

| Key | Mandatory | Default | Note |
|-----|-----------|---------|------|
| `private-key` | true | - | Base64. |
| `self-ip` | true | - | IPv4. |
| `self-ip-v6` | false | - | IPv6. |
| `dns-server` | false | - | Comma-separated IPs. |
| `mtu` | false | `1280` | |
| `peer` | true | - | Parenthesized map. `public-key`, `allowed-ips`, `endpoint` mandatory; `preshared-key`, `keepalive` optional. `endpoint` is `host:port`; IPv6 must be bracketed, e.g. `[2001:db8::1]:51820`. |

WireGuard always supports UDP (`udp-relay` implied `true`).