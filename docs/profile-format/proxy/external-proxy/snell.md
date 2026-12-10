---
sidebar_position: 9
---

# Snell

Snell is a private proxy protocol developed by the Surge team. It is designed to be lightweight and secure.

## Format

```ini
{proxy name} = snell, {server}, {port}, psk={psk}, version={version}, udp-relay={udp-relay}, obfs={obfs}, obfs-host={obfs-host}, obfs-uri={obfs-uri}
```

## Parameters

| Name           | Value                                                                                                                                                                                                                                                                                                                                                                                               | Mandatory | Note                                                                                                                                                                                                                                                                                                                |
|----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-----------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| proxy name     | -                                                                                                                                                                                                                                                                                                                                                                                                   | true      |                                                                                                                                                                                                                                                                                                                     |
| protocol       | snell                                                                                                                                                                                                                                                                                                                                                                                               | true      |                                                                                                                                                                                                                                                                                                                     |
| server         | -                                                                                                                                                                                                                                                                                                                                                                                                   | true      | Supports domain and IP formats.                                                                                                                                                                                                                                                                                     |
| port           | 0-65535                                                                                                                                                                                                                                                                                                                                                                                             | true      |                                                                                                                                                                                                                                                                                                                     |
| psk | - | true | Pre-shared key for authentication. Snell v6 requires 12–255 bytes. |
| version | 1–6 | false | Defaults to 1. Version 6 requires a v6 server in `default` mode. |
| udp-relay | true<br/>false | false | Defaults to true for v5, false for other versions. Supported with v3 and later. |
| udp-port | 1–65535 | false | Overrides the server's native QUIC UDP port in v5. Defaults to the main server port. |
| obfs | tls<br/>http | false | v5 supports HTTP obfuscation for its TCP transport. Omit for v6. |
| obfs-host      | -                                                                                                                                                                                                                                                                                                                                                                                                   | false     | Default value: cloudfront.net. Only applicable when obfs is specified.                                                                                                                                                                                                                                              |
| obfs-uri       | -                                                                                                                                                                                                                                                                                                                                                                                                   | false     | Default value: /. Only applicable when obfs is http.                                                                                                                                                                                                                                                                |
| underlying-proxy | -              | false     | Use a proxy or proxy group to connect another proxy (proxy chain). See [Common Parameters](/docs/profile-format/proxy#common-parameters). |

With `version=5`, QUIC v1/v2 connections detected from their Initial packet use native UDP to the
Snell server. Other UDP traffic uses the TCP tunnel, including through TCP-only underlying
proxies. Native QUIC relay needs a UDP-capable underlying proxy and an open UDP listener on the Snell server.

Surge `snell-server v5.0.1` can split large UDP-over-TCP replies across records; such replies may arrive truncated.

## Example

```ini
# A standard Snell proxy configuration
ProxySnell = snell, 192.0.2.1, 443, psk=yourpsk, version=3, udp-relay=true

# A Snell proxy configuration with HTTP obfuscation
ProxySnellObfs = snell, 192.0.2.1, 443, psk=yourpsk, version=2, obfs=http, obfs-host=www.example.com, obfs-uri=/

# Snell v5 with native QUIC
ProxySnellV5 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v5-psk, version=5

# Snell v6 in default mode
ProxySnellV6 = snell, 192.0.2.1, 443, psk=replace-with-your-snell-v6-psk, version=6, udp-relay=true
```
