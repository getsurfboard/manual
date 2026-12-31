# Surfboard Profile Syntax

Use with the [generation guide](./index.md).

## File Structure

Examples on this page are syntax snippets. Replace sample addresses, policy names, URLs and credentials with the user's values. If anything is missing, return a template and mark the incomplete lines with `# TODO`.

- Surge-style INI. Comments: `#`, `;`, `//`. Put a space before a trailing comment.
- Key/value separator: `=`. Parameter separator: `,`. Values may be wrapped in single or double quotes (required when a value contains `,`, `;` or spaces).
- Recognized sections (exact spelling, others silently ignored): `[General]`, `[Host]`, `[Proxy]`, `[Proxy Group]`, `[Rule]`, `[Panel]`, `[WireGuard <name>]`.
- Optional first line (managed subscription header):

```ini
#!MANAGED-CONFIG https://example.com/profile.conf interval=86400 strict=false
# TODO: replace the subscription URL
```

| Parameter | Default | Note |
|-----------|---------|------|
| `interval` | `86400` | Auto-update interval in seconds. Allow at least 900 seconds for background scheduling. |
| `strict` | `false` | Parsed but ignored. |

## Remote profile includes

Choose the directive by the format of the remote file:

| Remote content | Use | Policy source |
|----------------|-----|---------------|
| Whole profile to keep updated | `#!MANAGED-CONFIG` on the first line | The subscription supplies the profile. |
| One section from a profile | `#!include` inside that section | Included rules keep their own policies. |
| Named proxy lines or a profile with `[Proxy]` | `policy-path` in a group | Adds nodes to the group. |
| One domain per line | `DOMAIN-SET` in `[Rule]` | The local rule supplies the policy. |
| Rule lines without policies | `RULE-SET` in `[Rule]` | The local rule supplies the policy. |

Surfboard can import a Base64 subscription of supported share links separately. Convert it to named proxy lines before using it with `policy-path`. For example, `policy-path=https://example.com/nodes.txt, policy-regex-filter=HK` adds matching nodes. Replace the URL and check the result is nonempty.

Write `#!include <absolute HTTP(S) URL>[, <absolute HTTP(S) URL> ...]` on its own line inside a supported section:

```ini
[Rule]
DOMAIN,internal.example.com,DIRECT
# TODO: supply a profile whose [Rule] section ends with FINAL
#!include https://example.com/upstream.conf
```

- Each referenced file must declare the same section. An include is replaced in place by the contents of that section, in URL order; all other sections and the managed header are excluded. Rule lines retain their policy column.
- Quote a URL that contains a literal comma. Local paths and nested includes are unsupported.
- In an expanded `[Rule]`, the first `FINAL` ends rule matching. If the included `[Rule]` already supplies `FINAL`, put any local rules before the directive.
- `[WireGuard *]` selects all named `[WireGuard <name>]` sections. Duplicate names between included files or with locally declared sections are errors.
- The upstream managed `interval` in seconds sets the refresh age (default 86400). The main profile retains the include directives.

For `RULE-SET`, `DOMAIN-SET` and `policy-path`, set `update-interval` in seconds to request background refresh. Without it, a standalone profile refreshes stale lists on demand after 24 hours. Profiles with includes also schedule their otherwise unscheduled lists at 24 hours. The background worker checks at most every 15 minutes on its periodic schedule; a running VPN keeps its startup configuration. Failed updates retain the last valid copy.