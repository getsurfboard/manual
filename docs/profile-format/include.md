---
sidebar_position: 3
---

# Remote profile includes

Use `#!include` inside a section to pull in the same section from a remote Surfboard or Surge profile. For example, the following local profile keeps its own settings while using the upstream proxies, groups, and rules:

```ini
[General]
dns-server = system

[Proxy]
#!include https://example.com/upstream.conf

[Proxy Group]
#!include https://example.com/upstream.conf

[Rule]
DOMAIN,internal.example.com,DIRECT
#!include https://example.com/upstream.conf
```

- Supported sections: `[General]`, `[Host]`, `[Proxy]`, `[Proxy Group]`, `[Rule]`, `[Panel]`, and `[WireGuard <name>]`. Each referenced file must contain the requested section header. Unrelated sections and the upstream subscription header are not inserted into the local configuration.
- You can list multiple URLs on one line, separated by commas. Quote a URL if it contains a literal comma. Sections expand in the order listed, at the position of the directive. In an expanded `[Rule]` section, the first valid `FINAL` ends the list of effective rules.
- `[WireGuard *]` imports all named `[WireGuard <name>]` sections from the URLs. A name already present in the main profile or imported from another source is an error.
- Use absolute HTTP or HTTPS URLs. Local file paths and nested includes are unsupported.

Surfboard shares one cached copy per URL. It uses the upstream `#!MANAGED-CONFIG` `interval` in seconds for background updates when available, or 24 hours otherwise. A failed update leaves the previous valid copy available offline.

On Mobile, open **Tools → External resources manager → Included profiles** to refresh the cache or clear unused entries. **Update all** checks related includes together, so a proxy rename and the rules that use it can take effect together. Refresh skips rule includes after the effective `FINAL`. When background updates include both an upstream profile and the external resources it uses, Surfboard checks the combined result before replacing the offline copies. Backups store the main profile with its `#!include` directives; the remote files are downloaded again when needed.
