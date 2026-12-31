# Surfboard Profile Syntax

Use with the [generation guide](./index.md).

## [Proxy Group]

Line format:

```ini
{name} = {type}, member1, member2, ..., key=value, ...
```

Types: `select`, `url-test` (alias: `smart`), `fallback`, `load-balance`, `subnet`, `ssid`. Members are proxy names, group names, or built-in policies. Every group must have at least one member after expansion and filtering.

### Common Parameters

| Parameter | Value | Default | Note |
|-----------|-------|---------|------|
| `policy-path` | HTTP(S) URL | - | Named proxy lines with or without a `[Proxy]` header. For a full profile, only nodes from `[Proxy]` become members. |
| `policy-regex-filter` | Regex | `.*` | Searches names from `policy-path`, `include-all-proxies` and `include-other-group`. `HK` matches `HK-01`; use `^HK$` for an exact match. Explicit members are unaffected. |
| `update-interval` | Seconds | See [refresh behavior](./resources.md#remote-profile-includes) | Background refresh for `policy-path`. `interval` controls latency tests separately. |
| `hidden` | `true`/`false` | `false` | Hide from UI. |
| `no-alert` | `true`/`false` | `false` | Parsed for compatibility; do not rely on it to suppress alerts. |
| `include-all-proxies` | `true`/`false` | `false` | Include `[Proxy]` entries after filtering. To reuse another group's `policy-path` members, use `include-other-group`. |
| `include-other-group` | Quoted, comma-separated group names | - | Merge members recursively, e.g. `include-other-group="GroupA, GroupB"`. |

`evaluate-before-use` and `icon-url` are ignored. From Mobile 2.38.1, `smart` also ignores `policy-priority` and selects by `url-test` latency. Omit `policy-priority` when generating profiles: other group types can interpret the assignment as a member name.

### Type-Specific Parameters

| Type | Parameters | Defaults |
|------|-----------|----------|
| `select` | None. | - |
| `url-test` / `smart` | `url` (**MUST be `http://`**), `interval` (s), `tolerance` (ms), `timeout` (s) | `interval=600`, `tolerance=100`; inherit `proxy-test-url` and `test-timeout` from `[General]` |
| `fallback` | `url` (**MUST be `http://`**), `interval` (s), `timeout` (s) | `interval=600`; inherit `proxy-test-url` and `test-timeout` from `[General]` |
| `load-balance` | Random member selection. `persistent` is parsed but does not guarantee session affinity. | `persistent=false` |
| `subnet` / `ssid` | **MUST contain `default = <policy>`**; other entries are `condition = policy` where condition is `SSID:<name>`, `BSSID:<mac>`, `ROUTER:<ip>`, `TYPE:WIFI`/`WIRED`/`CELLULAR`, `MCCMNC:<mcc-mnc>` | - |

```ini
SelectGroup = select, NodeA, NodeB, DIRECT, REJECT
AutoGroup = url-test, NodeA, NodeB, url=http://www.gstatic.com/generate_204, interval=600, tolerance=100, timeout=5
SubGroup = select, policy-path=https://example.com/nodes.txt, update-interval=86400, policy-regex-filter=HK  # TODO: supply a proxy list URL
AllProxies = select, include-all-proxies=true
LBGroup = load-balance, NodeA, NodeB
SubnetGroup = subnet, default = NodeA, SSID:MyHome = NodeB, TYPE:WIFI = DIRECT
```

A `Global Proxy` select group is **auto-generated** from `[Proxy]` and external nodes, including those in hidden groups, excluding direct and reject policies. Reserve this name for the app.

Subnet conditions are evaluated in declaration order. Put specific SSIDs before `TYPE:WIFI` or the Wi-Fi condition will always win. SSID/BSSID matching requires location permission.