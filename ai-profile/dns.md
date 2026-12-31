# Surfboard Profile Syntax

Use with the [generation guide](./index.md).

## [General]

All keys optional.

| Key | Value | Default | Note |
|-----|-------|---------|------|
| `ipv6` | `true`/`false` | `false` | Enable IPv6 when the app follows the profile. An app-level override takes precedence. |
| `dns-server` | Comma-separated list | - | Items: `system`, IPv4, `IPv4:port`, bare IPv6, `[IPv6]:port`. |
| `encrypted-dns-server` | Comma-separated URLs or `off` | - | Servers are queried in parallel. `off` disables the entire global list, including legacy `doh-server` entries. See the URL formats below. |
| `encrypted-dns-skip-cert-verification` | `true`/`false` | `false` | Skip certificate verification for encrypted DNS. Insecure; testing only. |
| `doh-server` | Comma-separated `https://` URLs | - | **Legacy** alias of `encrypted-dns-server`, merged in memory at parse time. |
| `http-listen` | `IPv4:port` | - | Ports 1025–65535. For device-only access, use `127.0.0.1` and check the app's LAN sharing override: it can change both listeners to `0.0.0.0` and replace their ports. |
| `socks5-listen` | `IPv4:port` | - | Same restrictions as `http-listen`. Invalid listeners are ignored. |
| `skip-proxy` | Comma-separated list | - | IP, `IP/prefix`, `localhost`, wildcard (`*.local`), or exact domain. Matches go `DIRECT` before `[Rule]` evaluation. |
| `proxy-test-url` | URL | `http://www.gstatic.com/generate_204` | **MUST be `http://`.** |
| `internet-test-url` | URL | `http://www.gstatic.cn/generate_204` | **MUST be `http://`.** |
| `test-timeout` | Integer seconds | `5` | Connectivity test timeout. |
| `always-real-ip` | Comma-separated domains/wildcards | - | Stored verbatim; bypasses fake-IP. |
| `udp-policy-not-supported-behaviour` | `DIRECT`/`REJECT` | `REJECT` | Fallback when the selected chain cannot relay UDP. `DIRECT` allows unproxied traffic. In Rule-based mode, `block-quic` is checked first. If `FINAL` selects a chain without UDP support, reserved destinations such as `192.168.0.0/16` go direct instead of using the fallback. |

**DNS URLs** for `encrypted-dns-server` and `[Host]` `server:` overrides:

| Scheme | Transport | Default port | Example |
|--------|-----------|--------------|---------|
| `https://` | DoH | 443 | `https://dns.example.com/dns-query` |
| `h3://` | DoH over HTTP/3 | 443 | `h3://dns.example.com/dns-query` |
| `quic://` | DoQ | 853 | `quic://dns.example.com` |
| `tls://` | DoT | 853 | `tls://dns.example.com:853` |
| `tcp://` | Plain DNS over TCP (unencrypted) | 53 | `tcp://192.0.2.53:53` |

Only `https://` and `h3://` accept a custom path. Omit user information, query strings and fragments. Invalid global URLs are ignored. An encrypted DNS override in app settings takes precedence over the profile's global list.

Surfboard connects to these upstreams directly. To resolve an upstream hostname, it first checks `[Host]` for an IP mapping, following aliases. If no address is mapped, it uses the underlying network's system resolver. The profile's `dns-server` setting does not control this lookup.

```ini
[General]
dns-server = system
encrypted-dns-server = https://dns.example.com/dns-query, tls://dns.example.com:853  # TODO: set DNS upstreams
skip-proxy = 192.168.0.0/16, localhost, *.local
proxy-test-url = http://www.gstatic.com/generate_204
test-timeout = 5
udp-policy-not-supported-behaviour = REJECT
```

## [Host]

Custom DNS resolution. Format: `key = value[, value...]`. Put specific names before overlapping wildcards. A matching override takes precedence over the global DNS list. Use one `server:` value per key; only the first is used.

| Key form | Value form | Example |
|----------|-----------|---------|
| Domain or `*` wildcard | One or more IPs (v4/v6 mixed) | `example.com = 192.0.2.1, 2001:db8::1` |
| Domain or wildcard | Single domain (alias) | `foo.example.com = bar.example.com` |
| Domain or wildcard | Plain DNS: `server:<IPv4 or hostname>[:port]` or `server:<IPv6>` | `bar.example.com = server:192.0.2.53:5353` |
| Domain or wildcard | `server:system` / `server:syslib` | `baz.example.com = server:system` |
| Domain or wildcard | `server:https://` or `server:h3://` with a DoH URL | `doh.example.com = server:https://dns.example.com/dns-query` |
| Domain or wildcard | `server:tls://` or `server:quic://` | `example.com = server:tls://dns.example.com:853` |
| Domain or wildcard | `server:tcp://` (unencrypted) | `tcp.example.com = server:tcp://192.0.2.53:53` |
| `DOMAIN-SET:<url>` | Any value form above | `DOMAIN-SET:https://example.com/list.txt = 192.0.2.1` |
| `RULE-SET:<url>` | Any value form above | Domain rules in the set match for DNS. |