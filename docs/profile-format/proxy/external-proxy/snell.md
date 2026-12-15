---
sidebar_position: 9
---

# Snell

Snell is an encrypted proxy protocol developed by the Surge team. Surfboard supports versions 1 through 6.
See the [Surge Snell manual](https://manual.nssurge.com/policies/snell.html) for Surge-specific options and server downloads.

## Format

```ini
Name = snell, <server>, <port>, psk=<psk>[, version=<version>][, parameter=value, ...]
```

## Parameters

| Parameter | Required | Description |
| --- | --- | --- |
| `server`, `port` | Yes | A hostname or IP address and port (1–65535). |
| `psk` | Yes | The nonempty pre-shared key configured on the server. Snell v6 requires 12–255 bytes. Legacy profiles may use the key as the fourth field. |
| `version` | No | 1–6; defaults to 1. Set it explicitly to the version supported by the server. |
| `udp-relay` | No | Surfboard defaults to `true` for v5 and v6 and `false` for other versions. Applies to v3 and later. |
| `udp-port` | No | Overrides the server's native QUIC listener port in v5 (1–65535). Defaults to the main server port. |
| `mode` | No | v6 only: `default`, `unshaped`, or `unsafe-raw`. Defaults to `default`. |
| `obfs` | No | Use `http` or `tls` with v1–v3. For official v4/v5 servers, use `http` if obfuscation is enabled. Surfboard also supports `tls` with compatible v4 servers such as OpenSnell. In v5, obfuscation applies to the TCP transport. Omit with v6. |
| `obfs-host` | No | Hostname sent in the obfuscation handshake. Defaults to `cloudfront.net`. |
| `underlying-proxy` | No | A proxy or proxy group used to reach the Snell server. See [Common Parameters](/docs/profile-format/proxy#common-parameters). |

Surge also exposes `reuse` and a custom HTTP `obfs-uri`. Surfboard does not apply these options;
its HTTP obfuscation uses `/`.

## UDP relay and Snell v5

Surge automatically enables UDP relay for v3 and later. Surfboard enables it by default for v5
and v6. Set `udp-relay=false` to turn it off unless **Force UDP relay** is enabled in the app.
Set `udp-relay=true` to enable it on v3 and v4.

Surfboard detects QUIC v1/v2 from the Initial datagram and automatically uses the Snell v5 native
UDP listener when the route to the server supports UDP. Other UDP traffic, or any UDP traffic
through a TCP-only underlying proxy, uses the TCP tunnel. `udp-port` only changes the native v5
listener port.

For v5 UDP-over-TCP, a datagram and its Snell header must fit in a single 16,383-byte record.
Surfboard drops oversized outgoing datagrams and keeps the tunnel open. Surge `snell-server v5.0.1`
can split large replies across records; such replies may arrive truncated.

## Snell v6 modes

Snell v6 does not have QUIC Proxy Mode. It derives a transport profile from the PSK instead of using
legacy obfuscation. Surfboard supports the three modes documented by
[Surge](https://manual.nssurge.com/policies/snell.html#mode) and
[sing-box](https://sing-box.sagernet.org/configuration/outbound/snell/#mode).
The client and server modes must match. Setting `mode` on a policy with `version=1` through `5` is a profile error.

| Mode | Behavior |
| --- | --- |
| `default` | Encryption with PSK-derived traffic shaping. Used when `mode` is omitted. |
| `unshaped` | Encryption without traffic shaping. |
| `unsafe-raw` | No transport encryption or traffic shaping. Use only for debugging or inside an already encrypted tunnel. |

Surge's options for `dns-ip-preference` and multiple `listen` addresses belong in the server configuration.

## Examples

```ini
# A standard Snell proxy configuration
ProxySnell = snell, 192.0.2.1, 443, psk=yourpsk, version=3, udp-relay=true

# A Snell proxy configuration with HTTP obfuscation
ProxySnellObfs = snell, 192.0.2.1, 443, psk=yourpsk, version=2, obfs=http, obfs-host=www.example.com

# Snell v5 with native QUIC
ProxySnellV5 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v5-psk, version=5

# Snell v6 in default mode
ProxySnellV6 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v6-psk, version=6

# Snell v6 with encryption and no traffic shaping
ProxySnellV6Unshaped = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v6-psk, version=6, mode=unshaped
```
