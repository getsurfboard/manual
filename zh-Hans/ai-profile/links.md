# Surfboard Profile Syntax

Use with the [generation guide](./index.md).

## Share Links

Single-proxy share links the app accepts (convert them into `[Proxy]` lines when the user pastes one):

| Scheme | Notes |
|--------|-------|
| `ss://` | SIP002 (base64url userinfo) and legacy whole-base64 forms. `plugin=obfs-local;obfs=tls;obfs-host=...;obfs-uri=...` maps to obfs parameters. |
| `vless://` | Standard ID@HOST:PORT and Shadowrocket whole-Base64 none:ID@HOST:PORT. type=tcp/raw/ws/httpupgrade/grpc/xhttp/splithttp; security=none/tls/reality; transport path/host/serviceName/authority/mode; sni/flow/encryption/alpn/pbk/sid/pcs/vcn; allowInsecure/insecure; XHTTP extra client fields. |
| `vmess://` | v2rayN Base64 JSON. Required: `add`, `port`, `id`, `aid`, `tls`, `net`. Optional: `ps`, `sni`, `path`, `host`, `type` (empty, `none` or `auto`). `aid=0` enables `vmess-aead`; `tls=tls` enables TLS. Use `net=ws` or plain TCP. |
| `trojan://` | Query: `sni`, `type=ws`, `path`, `host`, `allowInsecure`. |
| `anytls://` | Query: `sni`, `insecure=1`. Default port 443. |
| `hysteria2://`, `hy2://` | Query: `sni`, `insecure=1`. Pair `obfs=salamander` or `obfs=gecko` with `obfs-password`. Default port 443. Convert `443,5000-6000` to main port `443` and `port-hopping="443;5000-6000"`. |

In Hysteria2 links, unknown `obfs` values and `obfs` without `obfs-password` are rejected. Map the obfuscation password to `salamander-password` or `gecko-password` in the profile. Keep the authentication password separate. Surfboard supports `tuic-v5` in profiles but has no `tuic://` importer.

Subscription URL schemes: `http(s)://`, `surfboard://`, `surge://`, `surge3://`. Deep links of the form `surfboard:///install-config?url=<encoded>` wrap a subscription URL.