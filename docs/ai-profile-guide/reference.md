---
sidebar_position: 1
---

# Profile Syntax Reference

> **Audience: AI assistants.** Complete, self-contained syntax tables for generating Surfboard profiles. Distilled from the parser source code (`surfboard-core/profile/`); if a construct is not listed here, it is not supported.
>
> Maintainers: keep this page in sync with both the source code and the per-topic pages under [Profile Format](/docs/profile-format/overview).

## File Structure

- Surge-style INI. Comments: `#`, `;`, `//` (whole-line or trailing).
- Key/value separator: `=`. Parameter separator: `,`. Values may be wrapped in single or double quotes (required when a value contains `,`, `;` or spaces).
- Recognized sections (exact spelling, others silently ignored): `[General]`, `[Host]`, `[Proxy]`, `[Proxy Group]`, `[Rule]`, `[Panel]`, `[WireGuard <name>]`.
- Optional first line (managed subscription header):

```ini
#!MANAGED-CONFIG https://example.com/profile.conf interval=86400 strict=false
```

| Parameter | Default | Note |
|-----------|---------|------|
| `interval` | - | Auto-update interval in seconds. |
| `strict` | - | Parsed but ignored. |

Canonical doc: [Managed Config](/docs/profile-format/managed_config)

## Remote profile includes

Write `#!include <absolute HTTP(S) URL>[, <absolute HTTP(S) URL> ...]` on its own line inside a supported section:

```ini
[Rule]
DOMAIN,internal.example.com,DIRECT
#!include https://example.com/upstream.conf
```

- Each referenced file must declare the same section. An include is replaced in place by the contents of that section, in URL order; all other sections and the managed header are excluded. Rule lines retain their policy column.
- Quote a URL that contains a literal comma. Local paths and nested includes are unsupported.
- In an expanded `[Rule]`, the first `FINAL` ends rule matching. If the included `[Rule]` already supplies `FINAL`, put any local rules before the directive.
- `[WireGuard *]` selects all named `[WireGuard <name>]` sections. Duplicate names between included files or with locally declared sections are errors.
- The upstream managed `interval` in seconds sets the refresh age (default 86400). The main profile retains the include directives.

Canonical doc: [Remote profile includes](/docs/profile-format/include)

## [General]

All keys optional.

| Key | Value | Default | Note |
|-----|-------|---------|------|
| `ipv6` | `true`/`false` | `true` | Enable IPv6 support. |
| `dns-server` | Comma-separated list | - | Items: `system`, IPv4, `IPv4:port`, bare IPv6, `[IPv6]:port`. |
| `encrypted-dns-server` | Comma-separated URLs | - | Schemes: `https://` (DoH, 443), `h3://` (DoH3, 443), `quic://` (DoQ, 853), `tls://` (DoT, 853), `tcp://` (plain DNS/TCP, 53; host[:port] only). `off` disables. Multiple servers are raced in parallel. Traditional `dns-server` is only used to resolve these hostnames. |
| `encrypted-dns-skip-cert-verification` | `true`/`false` | `false` | Skip certificate verification for encrypted DNS. Insecure; testing only. |
| `doh-server` | Comma-separated `https://` URLs | - | **Legacy** alias of `encrypted-dns-server`, merged in memory at parse time. |
| `http-listen` | `IP:port` | - | Port MUST be 1025-65535. |
| `socks5-listen` | `IP:port` | - | Port MUST be 1025-65535. |
| `skip-proxy` | Comma-separated list | - | Items: IP, `IP/prefix`, `localhost`, wildcard (`*.local`), plain domain. Bypasses proxying. |
| `proxy-test-url` | URL | `http://www.gstatic.com/generate_204` | **MUST be `http://`.** |
| `internet-test-url` | URL | `http://www.gstatic.cn/generate_204` | **MUST be `http://`.** |
| `test-timeout` | Integer seconds | `5` | Connectivity test timeout. |
| `always-real-ip` | Comma-separated domains/wildcards | - | Stored verbatim; bypasses fake-IP. |
| `udp-policy-not-supported-behaviour` | `DIRECT`/`REJECT` | `REJECT` | Fallback for UDP routed to a proxy without UDP relay. |

```ini
[General]
dns-server = system, 223.5.5.5, [2001:db8::1]:53
encrypted-dns-server = https://1.1.1.1/dns-query, tls://1.1.1.1:853
skip-proxy = 192.168.0.0/16, localhost, *.local, example.com
proxy-test-url = http://www.gstatic.com/generate_204
test-timeout = 5
udp-policy-not-supported-behaviour = DIRECT
ipv6 = true
```

Canonical docs: [General](/docs/profile-format/general/dns_server)

## [Proxy]

Line format:

```ini
{name} = {protocol}, {server}, {port}, [positional args...,] key=value, ...
```

Protocol keywords: `direct`, `reject`, `reject-tinygif`, `http`, `https`, `h2-connect`, `socks5`, `socks5-tls`, `shadowsocks` (aliases: `ss`, `custom`), `vmess`, `vless`, `trojan`, `hysteria2`, `tuic-v5`, `anytls`, `snell`, `wireguard`.

### Common Parameters

Valid on all protocols except `direct`/`reject`/`wireguard` (which support only `block-quic`).

| Parameter | Value | Default | Note |
|-----------|-------|---------|------|
| `udp-relay` | `true`/`false` | Per protocol (see tables) | Enables UDP forwarding. |
| `underlying-proxy` | Proxy or group name | - | Chain: connect through another proxy. Reference must exist; cycles rejected. |
| `block-quic` | `off`/`on`/`auto` | `auto` (`off` for `direct`) | Per-node QUIC (UDP/443) blocking. |

TLS parameters, valid on TLS-capable protocols (`https`, `h2-connect`, `socks5-tls`, `vmess`+`tls`, `vless`+`tls`, `trojan`, `hysteria2`, `tuic-v5`, `anytls`):

| Parameter | Value | Note |
|-----------|-------|------|
| `skip-cert-verify` | `true`/`false` | Skip certificate validation. |
| `sni` | Domain, or `off` | `sni=off` disables SNI entirely. Invalid values discarded. |
| `server-cert-fingerprint-sha256` | 64-char hex, comma-separated list | Certificate pinning. |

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
| `headers` | Empty | Quote the semicolon-separated `Name:Value` list. Supports `<random-string(n)>` and `<random-string(min-max)>` per CONNECT. |
| `max-streams` | `3` | Positive integer limiting concurrent tunnels per connection. |
| `udp-relay` | `false` | Enable only when the server supports HTTP/2 CONNECT-UDP on the standard MASQUE UDP path. An underlying proxy carries TCP. |

```ini
ProxyH2 = h2-connect, proxy.example, 443, username=user, password=example-password, sni=proxy.example, max-streams=3, udp-relay=true, headers="X-Padding:<random-string(16-32)>;X-Client:Surfboard"
```

### shadowsocks (ss, custom)

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| encrypt-method | true | - | `encrypt-method=` key or positional arg 4. See method list below. |
| password | true | - | `password=` key or positional arg 5. SS2022: base64, 16 bytes (aes-128) / 32 bytes (aes-256). |
| `udp-relay` | false | `false` | |
| `obfs` | false | - | `tls` or `http`. |
| `obfs-host` | false | `cloudfront.net` | Only when obfs set. |
| `obfs-uri` | false | `/` | Only when obfs set. |

Encrypt methods: `aes-128-gcm`, `aes-192-gcm`, `aes-256-gcm`, `chacha20-ietf-poly1305`, `xchacha20-ietf-poly1305`, `2022-blake3-aes-128-gcm`, `2022-blake3-aes-256-gcm`, `none`. Legacy stream ciphers (`rc4`, `rc4-md5`, `aes-*-cfb`, `aes-*-ctr`, `bf-cfb`, `camellia-*-cfb`, `salsa20`, `chacha20`, `chacha20-ietf`) are accepted **in debug builds only** — never generate them.

```ini
ProxySS = ss, 192.0.2.1, 8000, encrypt-method=chacha20-ietf-poly1305, password=<PASSWORD>, udp-relay=true, obfs=tls, obfs-host=example.com
ProxySS2022 = ss, 192.0.2.1, 8000, encrypt-method=2022-blake3-aes-256-gcm, password=<BASE64-32-BYTES>
```

### vmess

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| `username` | true | - | **MUST be a valid UUID.** |
| `tls` | false | `false` | |
| `ws` | false | `false` | WebSocket transport. |
| `ws-path` | false | `/` | |
| `ws-headers` | false | - | Format: `Key:Value|Key2:Value2`. |
| `vmess-aead` | false | `true` | |
| `encrypt-method` | false | `aes-128-gcm` | `aes-128-gcm` or `chacha20-ietf-poly1305`. |
| `udp-relay` | false | `false` | |
| TLS params | false | - | When `tls=true` and `sni` empty, SNI falls back to `Host` in `ws-headers`. |

```ini
ProxyVMess = vmess, 192.0.2.1, 443, username=<UUID>, ws=true, tls=true, ws-path=/v2, ws-headers=Host:cdn.example.com
```

### vless

`Name = vless, SERVER, PORT, username=ID[, key=value...]`. UDP is enabled by default.

Quote names containing `=` or commas and values containing commas. Escape literal backslashes as `\\` and double quotes as `\"` inside quoted text; unknown escapes such as `\d` remain literal.

| Parameter | Default | Meaning |
|---|---|---|
| `username` | `required` | UUID, or a user ID of 1–30 UTF-8 bytes |
| `tls` | `false` | Enable TLS; REALITY does not need this flag |
| `sni` | `server hostname` | TLS/REALITY server name; off disables ordinary TLS SNI |
| `skip-cert-verify` | `false` | Skip ordinary TLS certificate verification |
| `server-cert-verify-name` | `SNI/hostname` | Verify the certificate against this name independently of SNI |
| `server-cert-fingerprint-sha256` | `unset` | 64 hexadecimal digits; pins the leaf certificate instead of system trust |
| `alpn` | `transport default` | Protocol list; quote multiple entries, for example alpn="h2,http/1.1" |
| `flow` | `unset` | xtls-rprx-vision or xtls-rprx-vision-udp443; both use block-quic for UDP/443 |
| `reality-public-key` | `unset` | 32-byte server public key in standard or URL-safe Base64, padding optional; enables REALITY |
| `reality-short-id` | `empty` | 0–16 hexadecimal digits in pairs; requires reality-public-key |
| `encryption` | `none` | Copy the complete client encryption string supplied by the server |
| `udp-relay` | `true` | Enable XUDP forwarding, including multiple destinations |
| `block-quic` | `auto` | auto, on, off; same shared policy behavior as other protocols |
| `underlying-proxy` | `unset` | Name of the proxy or selected group used to reach this server |
| `ws` | `false` | Select WebSocket |
| `ws-path` | `/` | WebSocket/HTTPUpgrade path |
| `ws-headers` | `unset` | Pipe-separated Key:Value headers; Host sets the virtual host |
| `ws-http-upgrade` | `false` | Select HTTPUpgrade; requires ws=true |
| `grpc` | `false` | Select gRPC; requires TLS or REALITY |
| `grpc-service-name` | `empty` | Service name or custom /service/method path |
| `grpc-mode` | `gun` | gun or multi |
| `grpc-authority` | `sni, then server` | HTTP/2 authority |
| `xhttp` | `false` | Select XHTTP |
| `xhttp-path` | `/` | Request path, including an optional query |
| `xhttp-host` | `sni, then server` | HTTP Host; do not put Host in xhttp-headers |
| `xhttp-mode` | `auto` | auto, packet-up, stream-up, stream-one |
| `xhttp-headers` | `unset` | Pipe-separated Key:Value headers; browser User-Agent aliases are accepted |
| `xhttp-padding-bytes` | `100-1000` | Padding length or range |
| `xhttp-padding-obfs` | `false` | Obfuscate padding |
| `xhttp-padding-key` | `x_padding` | Padding query/cookie key |
| `xhttp-padding-header` | `X-Padding` | Padding header name |
| `xhttp-padding-placement` | `queryInHeader` | queryInHeader, header, cookie, query |
| `xhttp-padding-method` | `repeat-x` | repeat-x or tokenish |
| `xhttp-uplink-method` | `POST` | POST; GET requires packet-up |
| `xhttp-session-placement` | `path` | path, query, header, cookie |
| `xhttp-session-key` | `by placement` | Session field name |
| `xhttp-session-table` | `UUID` | Custom ASCII session alphabet; use with session-length |
| `xhttp-session-length` | `by alphabet` | Session length/range; provide enough combinations for uniqueness |
| `xhttp-seq-placement` | `path` | path, query, header, cookie |
| `xhttp-seq-key` | `by placement` | Sequence field name |
| `xhttp-uplink-data-placement` | `auto` | auto, body, header, cookie; header/cookie require packet-up |
| `xhttp-uplink-data-key` | `by placement` | Upload data field name |
| `xhttp-uplink-chunk-size` | `by placement` | Upload chunk length/range |
| `xhttp-no-grpc-header` | `false` | Omit the gRPC-style content type |
| `xhttp-max-each-post-bytes` | `1000000` | Maximum upload bytes per packet-up request |
| `xhttp-min-posts-interval` | `30` | Minimum milliseconds between packet-up requests |
| `xhttp-xmux-max-concurrency` | `unset` | Concurrent streams limit/range |
| `xhttp-xmux-max-connections` | `accepted, inert` | Preserved for compatibility; does not override engine behavior |
| `xhttp-xmux-max-reuse-times` | `unset` | Connection reuse limit/range |
| `xhttp-xmux-max-request-times` | `600-900` | Requests per connection limit/range |
| `xhttp-xmux-max-reusable-secs` | `1800-3000` | Connection age limit/range, seconds |
| `xhttp-xmux-keep-alive` | `accepted, inert` | Preserved for compatibility; engine manages keep-alive |

| Transport | Security | Vision |
|---|---|---|
| RAW/TCP | none, TLS, REALITY | TLS/REALITY or Encryption required |
| WebSocket | none, TLS | Encryption required |
| HTTPUpgrade | none, TLS | Encryption required |
| gRPC | TLS, REALITY | Unsupported |
| XHTTP | none, TLS, REALITY | Encryption required |

Only one transport selector may be true. REALITY implies secure transport and requires a matching server name. Old REALITY servers have automatic ML-KEM compatibility retry; do not generate an extra fallback parameter or disable authentication. Encryption is independent of TLS and must be copied from the server. Validate the complete Encryption string; never invent credentials. Vision on non-RAW transports requires Encryption; gRPC never supports Vision. Both Vision flow spellings defer UDP/443 blocking to block-quic. XHTTP HTTP/3 requires UDP-capable underlying transport. Unknown server-only XHTTP link fields are ignored; downloadSettings is rejected. The complete protocol reference and examples are in [VLESS](/docs/profile-format/proxy/external-proxy/vless).

### trojan

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| `password` | true | - | Non-empty. |
| `ws`, `ws-path`, `ws-headers` | false | `false`, `/`, - | Same as vmess. |
| `udp-relay` | false | `false` | |
| TLS params | false | - | Trojan is always TLS. |

```ini
ProxyTrojan = trojan, 192.0.2.1, 443, password=<PASSWORD>, sni=example.com, ws=true, ws-path=/ws
```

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
ProxyHysteria2 = hysteria2, 192.0.2.1, 443, password=<PASSWORD>, port-hopping="1234;5000-6000", port-hopping-interval=30, sni=example.com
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
ProxyTuic = tuic-v5, 192.0.2.1, 443, uuid=<UUID>, password=<PASSWORD>, alpn=h3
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
ProxyAnyTLS = anytls, 192.0.2.1, 443, password=<PASSWORD>, sni=example.com
```

### snell

| Parameter | Mandatory | Default | Note |
|-----------|-----------|---------|------|
| server, port | true | - | |
| psk | true | - | `psk=` key or positional arg 4. For v6, 12–255 bytes. |
| `version` | false | `1` | 1–6. v5 selects native UDP for QUIC v1/v2 on a UDP-capable path. |
| `obfs`, `obfs-host` | false | Off, `cloudfront.net` | v1–v3: `http` or `tls`. Official v4/v5 servers: `http` if enabled. Use `tls` for v4 only if the compatible server supports it (e.g. OpenSnell). Omit for v6. |
| `udp-relay` | false | `true` for v5 and v6; `false` otherwise | Effective in v3 and later. |
| `udp-port` | false | Server port | Optional v5 native QUIC UDP port, 1–65535. |
| `mode` | false | `default` | v6 only; must match the server. `unshaped` retains encryption; `unsafe-raw` removes it. |

Omit `reuse` and custom `obfs-uri` from Surfboard Snell policies.

```ini
ProxySnell = snell, 192.0.2.1, 443, psk=<PSK>, version=4, obfs=http, obfs-host=example.com, udp-relay=true
```

### wireguard

`[Proxy]` line only references a `[WireGuard <name>]` section:

```ini
ProxyWG = wireguard, section-name = HomeServer

[WireGuard HomeServer]
private-key = <BASE64>
self-ip = 192.0.2.2
dns-server = 1.1.1.1
mtu = 1280
peer = (public-key = <BASE64>, preshared-key = <BASE64>, allowed-ips = "0.0.0.0/0, ::/0", endpoint = example.com:51820, keepalive = 25)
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

Canonical docs: [Proxy](/docs/profile-format/proxy) · [shadowsocks](/docs/profile-format/proxy/external-proxy/shadowsocks) · [vmess](/docs/profile-format/proxy/external-proxy/vmess) · [vless](/docs/profile-format/proxy/external-proxy/vless) · [trojan](/docs/profile-format/proxy/external-proxy/trojan) · [hysteria2](/docs/profile-format/proxy/external-proxy/hysteria2) · [tuic-v5](/docs/profile-format/proxy/external-proxy/tuic-v5) · [anytls](/docs/profile-format/proxy/external-proxy/anytls) · [snell](/docs/profile-format/proxy/external-proxy/snell) · [http](/docs/profile-format/proxy/external-proxy/http) · [socks5](/docs/profile-format/proxy/external-proxy/socks5) · [wireguard](/docs/profile-format/proxy/external-proxy/wireguard) · [direct](/docs/profile-format/proxy/built-in-proxy/direct) · [reject](/docs/profile-format/proxy/built-in-proxy/reject)

## [Proxy Group]

Line format:

```ini
{name} = {type}, member1, member2, ..., key=value, ...
```

Types: `select`, `url-test` (alias: `smart`), `fallback`, `load-balance`, `subnet`, `ssid`. Members are proxy names, group names, or built-in policies.

### Common Parameters

| Parameter | Value | Default | Note |
|-----------|-------|---------|------|
| `policy-path` | URL | - | Remote proxy list (parsed as `[Proxy]` lines); members merged into the group. |
| `policy-regex-filter` | Regex | `.*` | Filters members from `policy-path`/`include-all-proxies`/`include-other-group`. |
| `update-interval` | Seconds | `86400` | `policy-path` background refresh interval. Min effective 900 (15 min); updates apply on next VPN start. |
| `hidden` | `true`/`false` | `false` | Hide from UI. |
| `no-alert` | `true`/`false` | `false` | |
| `include-all-proxies` | `true`/`false` | `false` | Include all `[Proxy]` entries (regex-filtered). |
| `include-other-group` | Quoted, comma-separated group names | - | Merge members of other groups (recursive). |

`evaluate-before-use` and `icon-url` are parsed but **silently ignored**.

Only `smart` groups accept Surge's `policy-priority` parameter. Surfboard ignores the weights, preserves member order, and uses `url-test` selection. You can keep the parameter in a shared Surge profile.

### Type-Specific Parameters

| Type | Parameters | Defaults |
|------|-----------|----------|
| `select` | None. | - |
| `url-test` / `smart` | `url` (**MUST be `http://`**), `interval` (s), `tolerance` (ms), `timeout` (s) | `interval=600`, `tolerance=100`, `timeout=5` |
| `fallback` | `url` (**MUST be `http://`**), `interval` (s), `timeout` (s) | `interval=600`, `timeout=5` |
| `load-balance` | `persistent=true/false` | `false` |
| `subnet` / `ssid` | **MUST contain `default = <policy>`**; other entries are `condition = policy` where condition is `SSID:<name>`, `BSSID:<mac>`, `ROUTER:<ip>`, `TYPE:WIFI`/`WIRED`/`CELLULAR`, `MCCMNC:<mcc-mnc>` | - |

```ini
SelectGroup = select, NodeA, NodeB, DIRECT, REJECT
AutoGroup = url-test, NodeA, NodeB, url=http://www.gstatic.com/generate_204, interval=600, tolerance=100, timeout=5
SubGroup = select, policy-path=https://example.com/nodes.txt, update-interval=86400, policy-regex-filter=HK
AllProxies = select, include-all-proxies=true
LBGroup = load-balance, NodeA, NodeB, persistent=true
SubnetGroup = subnet, default = NodeA, TYPE:WIFI = DIRECT, SSID:MyHome = NodeB
```

A `Global Proxy` select group (all non-hidden proxies, excluding DIRECT/REJECT) is **auto-generated**; never define it yourself.

SSID/BSSID-based groups require location permission on the device.

Canonical docs: [Proxy Group](/docs/profile-format/proxygroup/) · [select](/docs/profile-format/proxygroup/select) · [url-test](/docs/profile-format/proxygroup/auto) · [fallback](/docs/profile-format/proxygroup/fallback) · [load-balance](/docs/profile-format/proxygroup/load-balance) · [subnet/ssid](/docs/profile-format/proxygroup/subnet)

## [Rule]

Line format: `TYPE,value,policy[,attributes...]`. Evaluated **top-down, first match wins**. `policy` must be a defined proxy/group or a built-in policy name.

| Type | Syntax | Note |
|------|--------|------|
| `DOMAIN` | `DOMAIN,www.example.com,Proxy` | Exact match. |
| `DOMAIN-SUFFIX` | `DOMAIN-SUFFIX,example.com,Proxy` | Matches the domain and all subdomains. |
| `DOMAIN-KEYWORD` | `DOMAIN-KEYWORD,example,Proxy` | Substring match. |
| `DOMAIN-WILDCARD` | `DOMAIN-WILDCARD,*.example.com,Proxy` | `*`/`?` wildcards. |
| `DOMAIN-SET` | `DOMAIN-SET,https://example.com/list.txt,Proxy` | Remote URL **only**. File: one domain per line; leading `.` = suffix match, otherwise exact. Optional 4th field `update-interval=<seconds>` for background refresh (min effective 900; applies on next VPN start). |
| `IP-CIDR` / `IP-CIDR6` | `IP-CIDR,192.0.2.0/24,DIRECT,no-resolve` | CIDR. Bare IP without mask accepted: treated as /32 (IPv4) or /128 (IPv6). |
| `GEOIP` | `GEOIP,CN,DIRECT,no-resolve` | Two-letter country code. |
| `PROCESS-NAME` | `PROCESS-NAME,com.example.app,Proxy` | Android package name; wildcards supported. |
| `USER-AGENT` | `USER-AGENT,ExampleApp*,DIRECT` | Wildcard match on HTTP User-Agent. |
| `SUBNET` | `SUBNET,TYPE:WIFI,DIRECT` | Subtypes: `SSID:`, `BSSID:`, `ROUTER:`, `TYPE:WIFI/WIRED/CELLULAR`, `MCCMNC:`. Requires location permission for SSID/BSSID. |
| `DEST-PORT` | `DEST-PORT,443,DIRECT` | Port expression: plain port, closed range (`8000-9000`), or operator (`>`, `<`, `>=`, `<=`; e.g. `>=50000`). Ports 1-65535. |
| `SRC-IP` | `SRC-IP,192.0.2.10,DIRECT` | Source IP, exact or CIDR (`192.0.2.0/24`). Only matches traffic received via the LAN proxy (http-listen/socks5-listen). |
| `SRC-PORT` | `SRC-PORT,>=50000,DIRECT` | Client source port expression (same grammar as DEST-PORT). |
| `IN-PORT` | `IN-PORT,6152,DIRECT` | LAN proxy listen port expression (same grammar as DEST-PORT). Only matches traffic received via the LAN proxy. |
| `PROTOCOL` | `PROTOCOL,QUIC,REJECT` | `HTTP` (TCP:80), `HTTPS` (TCP:443), `TCP`, `UDP`, `QUIC` (UDP:443). |
| `RULE-SET` | `RULE-SET,https://example.com/rules.conf,Proxy` | Remote URL **only**. `RULE-SET,SYSTEM`/`RULE-SET,LAN` NOT supported. File lines are rules **without** the policy column (policy inherited). Nested `RULE-SET` forbidden. Optional 4th field `update-interval=<seconds>` for background refresh (min effective 900; applies on next VPN start). |
| `AND` / `OR` / `NOT` | `AND,((RULE1),(RULE2)),Proxy` | AND/OR take ≥2 sub-rules, NOT exactly 1. Sub-rules have no policy. Max nesting depth 16. No `RULE-SET`/`DOMAIN-SET` inside. Any invalid sub-rule drops the whole rule. |
| `FINAL` | `FINAL,Proxy` | Catch-all. MUST be the last rule. |

Rule attributes (4th column onward), only on `DOMAIN`/`DOMAIN-SUFFIX`/`DOMAIN-KEYWORD`/`DOMAIN-WILDCARD`/`PROCESS-NAME`/`USER-AGENT`:

| Attribute | Effect |
|-----------|--------|
| `force-remote-dns` | Resolve the domain via the proxy instead of locally. |
| `enhanced-mode` | Enable enhanced matching mode. |

`no-resolve` on IP-based rules is accepted (compatibility) and conventionally means "do not trigger DNS resolution to evaluate this rule".

```ini
[Rule]
DOMAIN,www.example.com,Proxy
DOMAIN-SUFFIX,ads.example.com,REJECT
DOMAIN-KEYWORD,tracker,REJECT
PROCESS-NAME,com.example.app,Proxy,force-remote-dns
IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
SUBNET,TYPE:WIFI,DIRECT
PROTOCOL,QUIC,REJECT
AND,((DOMAIN-SUFFIX,example.com),(DEST-PORT,443)),Proxy
GEOIP,CN,DIRECT
RULE-SET,https://example.com/reject-rules.conf,REJECT
FINAL,Proxy
```

Canonical docs: [Rule](/docs/profile-format/rule/) · [domain](/docs/profile-format/rule/domain) · [ip](/docs/profile-format/rule/ip) · [process](/docs/profile-format/rule/process) · [ruleset](/docs/profile-format/rule/ruleset) · [domainset](/docs/profile-format/rule/domainset) · [logical](/docs/profile-format/rule/logical) · [subnet](/docs/profile-format/rule/subnet) · [misc](/docs/profile-format/rule/misc) · [user-agent](/docs/profile-format/rule/user-agent) · [final](/docs/profile-format/rule/final)

## [Host]

Custom DNS resolution. Format: `key = value[, value...]`.

| Key form | Value form | Example |
|----------|-----------|---------|
| Domain or `*` wildcard | One or more IPs (v4/v6 mixed) | `example.com = 192.0.2.1, 2001:db8::1` |
| Domain or wildcard | Single domain (alias) | `foo.example.com = bar.example.com` |
| Domain or wildcard | `server:<IP>` / `server:<IP>:<port>` | `bar.example.com = server:1.1.1.1` |
| Domain or wildcard | `server:system` / `server:syslib` | `baz.example.com = server:system` |
| Domain or wildcard | `server:https://<doh-url>` | `doh.example.com = server:https://1.1.1.1/dns-query` |
| `DOMAIN-SET:<url>` | Any value form above | `DOMAIN-SET:https://example.com/list.txt = 192.0.2.1` |
| `RULE-SET:<url>` | Any value form above | Domain rules in the set match for DNS. |

Canonical docs: [Host](/docs/profile-format/host/)

## [Panel]

```ini
{name} = title="...", content="...\n...", style=good|info|alert|error
```

`title` and `content` mandatory; `style` optional. `\n` produces a line break. `icon` is parsed but ignored.

Canonical doc: [Panel](/docs/profile-format/panel/static)

## Share Links

Single-proxy share links the app accepts (convert them into `[Proxy]` lines when the user pastes one):

| Scheme | Notes |
|--------|-------|
| `ss://` | SIP002 (base64url userinfo) and legacy whole-base64 forms. `plugin=obfs-local;obfs=tls;obfs-host=...;obfs-uri=...` maps to obfs parameters. |
| `vless://` | Standard ID@HOST:PORT and Shadowrocket whole-Base64 none:ID@HOST:PORT. type=tcp/raw/ws/httpupgrade/grpc/xhttp/splithttp; security=none/tls/reality; transport path/host/serviceName/authority/mode; sni/flow/encryption/alpn/pbk/sid/pcs/vcn; allowInsecure/insecure; XHTTP extra client fields. |
| `vmess://` | v2rayN base64 JSON (`ps`/`add`/`port`/`id`/`tls`/`sni`/`net`/`path`/`host`). Only `net=ws` (or plain TCP) supported. |
| `trojan://` | Query: `sni`, `type=ws`, `path`, `host`, `allowInsecure`. |
| `anytls://` | Query: `sni`, `insecure=1`. Default port 443. |
| `hysteria2://`, `hy2://` | Query: `sni`, `insecure=1`, `obfs=salamander|gecko` + `obfs-password`. Port list uses **commas** (`443,5000-6000`) — convert to semicolons in `port-hopping`. |

Subscription URL schemes: `http(s)://`, `surfboard://`, `surge://`, `surge3://`. Deep links of the form `surfboard:///install-config?url=<encoded>` wrap a subscription URL.
