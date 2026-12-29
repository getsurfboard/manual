---
sidebar_position: 5
---

# ChangeLog

### mobile-2.38.2

- **Fixes**
  - Fix an issue on Android 13 that could prevent the VPN from starting again after it was turned off.
  - Fix an issue where proxies could remain unreachable after a temporary encrypted DNS lookup failure.
  - Fix a crash when switching apps while viewing a large proxy group.

### mobile-2.38.1

- **UI & Theme**
  - Switch between horizontal tabs and vertical groups on the Proxies screen.
- **Fixes**
  - Fix stale checkmarks and Public IP card data after switching nodes while connected to the VPN.
  - Ignore `policy-priority` in Surge `smart` groups to avoid treating it as a proxy name. Node selection still uses `url-test`.
  - Fix a crash when handling UDP traffic after reconnecting the VPN.
  - Fix crashes when leaving Profiles during a refresh or sending the app to the background on some devices.
- **Improvements**
  - Speed up cold starts, shorten the splash animation, and reduce stutter when IP widgets refresh.
  - Improve app search in Bypass config and refresh large proxy lists more smoothly during latency tests.

### mobile-2.38.0

**Compatibility: Android 7.0 or later is required.**

- **New Features**
  - Support Snell v5 and v6, with UDP relay enabled by default for Snell v6.
  - Show destination regions in Recent Requests and filter requests by region.
  - Support IPinfo GeoIP databases.
  - Show the active upstream proxy node in proxy details.
- **UI & Theme**
  - Improve background blur rendering performance.
- **Fixes**
  - Fix stale subnet routes after network changes.
  - Fix duplicate scrollbars in Recent Requests.
  - Fix unintended autocomplete selections in the profile editor.
- **Improvements**
  - Keep VPN and USB hotspot services running when Android reclaims the app's UI process.
  - Improve app startup and VPN connection speed.
  - Reduce VPN memory usage, background overhead, and APK size.
  - Improve Snell syntax highlighting and autocomplete in both native and Explorer web editors.
  - Allow recovery of drafts when external profile edits fail to save.

### tv-1.3.0

**Compatibility: Android 7.0 or later is required.**

- **New Features**
  - Add per-app split tunneling to choose which apps use or bypass the VPN.
  - Support Snell v5 and v6, with UDP relay enabled by default for Snell v6.
  - Support IPinfo GeoIP databases.
- **UI & Theme**
  - Redesign the dashboard with real-time network speeds, a 30-second speed chart, and session traffic statistics.
  - Redesign the Profiles, Proxies, and Tools screens and common dialogs for easier remote control navigation.
- **Fixes**
  - Fix incorrect page height in the built-in browser.
  - Fix stale subnet routes after network changes.
- **Improvements**
  - Keep VPN connections active when Android reclaims the app's UI process.
  - Improve startup, screen transitions, list scrolling, and latency test updates.
  - Reduce VPN memory usage, background overhead, and APK size.
  - Improve Snell syntax highlighting and autocomplete in the Explorer web editor.

### tv-1.2.0

**Compatibility: Android 7.0 or later is required.**

- **New Features**
  - Support VLESS with REALITY, XHTTP, and share-link imports, plus TUIC v5, Snell v4, and HTTP/2 CONNECT. UDP relay is available on servers that support CONNECT-UDP.
  - Add DNS over HTTP/3, QUIC, TLS, and TCP, with per-domain server settings.
  - Include remote profiles with `#!include`. External rule, domain, and proxy lists can refresh on a schedule and retain the last valid copy if an update fails.
  - Provide a default profile with ad-blocking rules on fresh installs. Import profiles by URL and use autocomplete in the Explorer web editor.
- **UI & Theme**
  - Redesign the TV home screen and three-pane settings for remote controls. Restore focus when returning to a screen, and require confirmation before deleting a profile.
  - Switch between rule-based, direct, and global modes from the dashboard. Add settings for VPN on boot, MTU, and LAN proxies. Remove the old DNS card.
- **Fixes**
  - Improve VPN start and stop reliability. Fix issues with WireGuard IPv6 endpoints, Hysteria2 port hopping, and subscription updates.
- **Improvements**
  - Optimize TCP and UDP forwarding, update the built-in GeoIP database, and add Turkish.

### mobile-2.37.0

**Compatibility: Android 7.0 or later is required.**

- **New Features**
  - Include proxies, policy groups, and rules from remote profiles with `#!include`. Includes refresh in the background and retain the last valid copy if an update fails.
  - Add autocomplete to the Android and Explorer profile editors. Complete sections, rules, proxy types, and parameters by tapping a suggestion or using the keyboard.
- **UI & Theme**
  - Add live blur to toolbars, bottom bars, and popups on Android 12+ with a display that supports at least 120 Hz.
  - Add filled and outlined card styles. Remove Pure Black mode while preserving the selected dark mode setting on upgrade.
  - Edit encrypted DNS and Hosts directly in the detail pane of large-screen settings.
- **Fixes**
  - Fix a crash when opening the main screen on some older Android devices. Show a retry prompt when Android blocks VPN startup.
  - Fix slow downloads for narrower-channel clients on some Realtek USB hotspots running at 5 GHz / 80 MHz.
- **Improvements**
  - Prompt x86 devices running an ARM build to install the matching APK.

### mobile-2.36.1
- **New Features**
  - Support HTTP/2 CONNECT proxies, with UDP relay on servers that support CONNECT-UDP.
  - Add USB hotspot support for Realtek RTL8188CUS (`0BDA:8176`) on Android 9+ (2.4 GHz / 20 MHz).
- **UI & Theme**
  - Improve the two-pane layout on large screens and in split-screen mode. Preserve detail screen state and profile drafts when resizing.
- **Fixes**
  - Keep Cloudflare speed tests from unexpectedly opening an external browser.
  - Show DNS lookup errors in NAT detection.
  - Fix subscription updates failing due to duplicate cookies.
  - Prevent local proxy startup failures from disrupting the VPN.

### mobile-2.36.0
- **New Features**
  - Support VLESS proxies with REALITY, XHTTP, and `vless://` share link imports.
  - Add encrypted DNS over HTTP/3, QUIC, and TLS, with per-domain server settings. Plain DNS over TCP is also supported.
  - Add a USB hotspot that routes clients’ IPv4 traffic through Surfboard VPN on Android 9 or later. Supported Realtek USB Wi-Fi adapters include RTL8188EUS (`0BDA:8179`), RTL8811CU (`0BDA:C811`), and RTL8821CU (`0BDA:C820`).
- **UI & Theme**
  - Add regional presets and connectivity checks to encrypted DNS settings. Remove the dashboard DNS card and home-screen DNS widget.
  - View and download a profile’s external rule sets, domain sets, and proxy lists from its menu.
- **Fixes**
  - Fix pinned profile names changing when a rename failed.
  - Fix a WebDAV download failure that could affect local profiles.
  - Fix requests on the same connection being processed out of order in the web file manager.

### mobile-2.35.2
- **Fixes**
  - Fixed several crashes reported on some devices.
  - Fixed Hysteria2 port hopping: configurations using it now connect instead of failing or being silently ignored.
  - Fixed proxy servers whose domain resolves only to IPv6 failing to connect when the IPv4 lookup was slow.
- **Improvements**
  - Native crash reports now record the exact crash site, making stability issues easier to diagnose.
  - Updated the built-in GeoIP database.

### mobile-2.35.1
- **New Features**
  - **External Resource Auto-Update**: RULE-SET, DOMAIN-SET and policy-path resources can declare an `update-interval` and are refreshed automatically in the background.
  - Rule support for Surge port expressions (`DEST-PORT` / `SRC-PORT` / `IN-PORT` ranges and operators), `SRC-IP` CIDR, and bare IP addresses (treated as a /32 or /128).
  - Proxy servers with domain endpoints are resolved through `[Host]` rules, improving connection reliability and speed test stability.
  - SSH Dump now blocks the system HTTP proxy so third-party app traffic stays in the capture; speed tests continue to work normally.
- **Fixes**
  - Fixed external resource updates replacing a good cached resource with unusable content (empty body, error page, etc.), which could break profiles.
  - Fixed certain Shadowsocks nodes failing to connect.
  - Fixed a crash when importing malformed proxy URLs; unsupported entries are now skipped.
  - Fixed the app crashing instead of falling back to DIRECT when a proxy strategy failed.
  - Fixed DNS-over-HTTPS lookups hanging when every configured server failed.
  - Fixed a stability issue in the native engine under rapid VPN start/stop.
  - Fixed the speedometer occasionally looping through the system HTTP proxy.
  - Fixed a crash when stopping the VPN on some devices.
- **Improvements**
  - Fixed QUIC connection caching, Snell hangs and buffer handling issues.
  - Updated the built-in GeoIP database.
  - Updated dependencies (OkHttp, AppCompat, Netty) and compile against Android SDK 37.

### mobile-2.35.0
- **New Features**
  - **External Resource Auto-Update**: RULE-SET, DOMAIN-SET and policy-path resources can declare an `update-interval` and are refreshed automatically in the background.
  - Rule support for Surge port expressions (`DEST-PORT` / `SRC-PORT` / `IN-PORT` ranges and operators), `SRC-IP` CIDR, and bare IP addresses (treated as a /32 or /128).
  - Proxy servers with domain endpoints are resolved through `[Host]` rules, improving connection reliability and speed test stability.
  - SSH Dump now blocks the system HTTP proxy so third-party app traffic stays in the capture; speed tests continue to work normally.
- **Fixes**
  - Fixed external resource updates replacing a good cached resource with unusable content (empty body, error page, etc.), which could break profiles.
  - Fixed certain Shadowsocks nodes failing to connect.
  - Fixed a crash when importing malformed proxy URLs; unsupported entries are now skipped.
  - Fixed the app crashing instead of falling back to DIRECT when a proxy strategy failed.
  - Fixed DNS-over-HTTPS lookups hanging when every configured server failed.
  - Fixed a stability issue in the native engine under rapid VPN start/stop.
  - Fixed the speedometer occasionally looping through the system HTTP proxy.
- **Improvements**
  - Fixed QUIC connection caching, Snell hangs and buffer handling issues.
  - Updated the built-in GeoIP database.
  - Updated dependencies (OkHttp, AppCompat, Netty) and compile against Android SDK 37.

### mobile-2.34.4
- **New Features**
  - **Pinned Profile Shortcuts**: Pinned profiles now appear as dynamic launcher shortcuts; long-press the app icon to switch profiles directly.
  - Hysteria2: support the `gecko-password` parameter.
  - VMess: support the `encrypt-method` parameter.
  - Maximum MTU raised from 32000 to 64000.
- **Fixes**
  - Fixed screen flicker when starting the VPN via a deep link.
  - Fixed WireGuard profiles failing to connect when the endpoint is an IPv6 address.
  - Fixed a rare crash when stopping and immediately restarting the VPN.
  - Fixed the selected profile occasionally reverting to the previous one after a switch.
  - Show a toast instead of crashing when the system blocks VPN auto-start.
  - Fixed crash when the VPN permission dialog cannot be launched.
  - Fixed crash when opening the file picker.
  - Fixed a rare crash during dashboard animations.
  - Fixed VPN being disconnected when exporting a backup.
  - Fixed timestamp wrapping in the Last Exit Reason section of Developer Options.
- **Improvements**
  - Reduced app size.

### mobile-2.34.3
- **Fixes**
  - Fixed SSH Dump crashing the app when enabled.
  - Fixed crash when opening the file picker on devices without a file manager (e.g. some TV boxes).

### mobile-2.34.2
- **New Features**
  - **Default Profile**: Fresh installs now include a ready-to-use default profile with built-in ad-blocking rules.
- **Fixes**
  - Fixed the snackbar floating above the bottom navigation bar when using 3-button navigation.
  - Fixed connections hanging when IPv6 is unreachable; they now fail fast.
  - Fixed rules not updating after the content of a DOMAIN-SET / RULE-SET list changes.
  - Fixed a stability issue in the native engine.
- **Improvements**
  - Improved TCP/UDP forwarding performance and reduced per-packet CPU usage.
  - Smoother network speed chart without flickering.
  - Updated built-in GeoIP database.

### mobile-2.34.1
- **New Features**
  - **Backup & Restore**: Export app settings and proxy profiles to a password-protected archive and restore them on another device. Cross-version compatible.
  - **Subnet Proxy Group**: Support the `subnet` group type, which automatically selects a proxy based on the current network environment (e.g. WiFi, cellular, SSID, gateway).
  - **mDNS Resolution**: Resolve .local domains for third-party apps; multicast traffic is now sent directly.
  - Dashboard now refreshes public IP and DNS when returning to the app or switching tabs.
- **Fixes**
  - Fixed crash when the built-in GeoIP database file is corrupted.
  - Fixed crash when changing a proxy group after the VPN has stopped.
  - Fixed crash when switching tabs during activity recreation.
  - Kept system bars edge-to-edge in the proxy info dialog.
  - Fixed VPN startup failure leaving the UI frozen.
- **Improvements**
  - Improved the network speed chart display.

### mobile-2.33.0
- **New Features**
  - **TUIC v5**: Support TUIC v5 proxy protocol.
  - **[Host] Rule Sets**: Support `DOMAIN-SET` and `RULE-SET` entries in the `[Host]` section for assigning DNS servers to domain lists.
- **Fixes**
  - Fixed idle connections causing continuous CPU usage and battery drain.
  - Fixed UDP not working for AnyTLS/Trojan/VMess/Snell proxies when chained over a TCP-only `underlying-proxy`.
- **Improvements**
  - Profile editor now wraps long lines at character boundaries.
  - Improved TCP packet forwarding performance.
  - Updated built-in GeoIP database.

### mobile-2.32.4
- **New Features**
  - **AnyTLS UDP Relay**: Support UDP relay for AnyTLS proxies.
  - **UDP Proxy Chaining**: Support `underlying-proxy` to chain proxies for UDP traffic.
- **Fixes**
  - Fixed UDP proxy not updating when switching selections in a proxy group.
- **Improvements**
  - Improved speed test accuracy for proxies using `underlying-proxy`.
  - Simplified proxy group list to a single-line layout.
  - Updated built-in GeoIP database.

### mobile-2.32.3
- **Improvements**
  - Support entering multiple IP addresses (comma-separated) in single DNS host record.

### mobile-2.32.2
- **New Features**
  - **DOMAIN-WILDCARD Rule**: Support DOMAIN-WILDCARD rule type for matching domain names with wildcards.
  - **Salamander Password for Hysteria2**: Support `salamander-password` parameter for Hysteria2 proxy.
  - **Turkish Language**: Add Turkish language support.
- **Fixes**
  - Fix Shadowsocks AEAD buffer overflow crash.
  - Fix missing syntax highlighting keywords in ProfileEditor.
- **Improvements**
  - Update built-in GeoIP database.

### mobile-2.31.1
- **New Features**
  - **TLS Certificate Pinning**: Support `server-cert-fingerprint-sha256` parameter to pin server TLS certificates. Works with all TLS-based proxies (Trojan, VMess, Hysteria2, AnyTLS, Snell, HTTPS, SOCKS5-TLS).
  - **Snell v4**: Support Snell v4 protocol.
  - **Explorer URL Import**: Support importing profiles from URLs directly via the Explorer web service.
  - **Block QUIC**: Support `block-quic` parameter to block QUIC (HTTP/3) traffic on specific proxies.
- **Fixes**
  - Fixed certain proxy configurations causing routing rules to not match correctly.

### mobile-2.31.0
- **Improvements**
  - Optimized profile import speed.
  - Added speed test warmup to reduce cold-start bias on measurement accuracy.
- **Fixes**
  - Fixed large domain-based rulesets (RULE-SET) not taking effect.
  - Fixed incorrect parsing of trailing comment text in configuration lines.
  - Fixed severely underreported rule counts for DOMAIN-SET and nested RULE-SET.
  - Fixed compatibility issues with certain HTTPS proxy servers.
  - Fixed mobile version checker incorrectly prompting for TV app updates.
  - Updated built-in GeoIP database.

### tv-1.1.1

- **Fixes**
  - Fixed some HTTPS proxies not working
  - Fixed incorrect parsing of trailing comments in profile files
  - Fixed inaccurate rule count for DOMAIN-SET and nested RULE-SET
  - Fixed mobile version checker incorrectly prompting for TV app updates
  - Fixed some DOMAIN-SET/RULE-SET not taking effect

### tv-1.1.0

- **New Features**
  - Added Explorer service with QR code for profile import
  - Added DNS and Private IP cards to dashboard
  - Added speed test entry to Tools row
  - Support Snell/AnyTLS/Hysteria2/Shadowsocks 2022 protocol
  - Support Smart proxy group type (fallback to auto)
  - Support underlying-proxy to chain proxies
  - Support all Host DNS rule types for proxy domains
  - Support custom port in DNS server host rules
  - Support multiple DoH servers
  - Support DoH server definition in Host section
  - Support importing Hysteria2/hy2 and anytls:// URI schemes
  - Support IPv6
  - Support lower MTU to 1400
- **Fixes**
  - Fixed proxy group card title to 2 lines for consistent item height
  - Fixed IPv6 DNS not being used
- **Improvements**
  - Optimized profile import speed
  - Reduced memory usage
  - Support TLS 1.3 on older Android versions via Conscrypt
  - Strip quotes when displaying proxy names
  - Updated translations
  - Updated GeoIP database

### mobile-2.30.0

- **New Features**
  - **Underlying Proxy (Proxy Chain)**: Support configuring an underlying proxy for any proxy type, enabling proxy chaining.
  - **Picture-in-Picture Speed Window**: Display real-time network speed in a floating PiP window. (Requires Android 8+)
  - **Profile Editor Keyboard Shortcuts**: Readline-style shortcuts including Ctrl+T for character transpose, Ctrl+A/Ctrl+E for cursor movement.
  - **HTTP Basic Auth for External Resources**: Support HTTP Basic Authentication in external resource URLs.

- **Fixes**
  - Fix cookie persistence for profile download requests.
  - Fix crash when opening very large profiles in editor.
  - Fix crash when editing DoH server after deletion during verification.
  - Fix STUN NAT detection reliability.
  - Fix LogcatViewer display in split-screen mode.

- **Improvements**
  - Optimized domain matching performance with C++ SuffixTree implementation.
  - Improved profile loading speed by reducing unnecessary data decompression.
  - Reduced memory usage in system monitoring panel.
  - Updated embedded GeoIP database.

### mobile-2.29.6

- **New Features**
  - **Lower MTU Limit**: MTU can now be lowered down to 1400.
  - **DoH Item in Host List**: Host list now supports adding DoH server entries.

- **Fixes**
  - Fixed several crash issues.
  - Fixed OOM when decoding large profiles.

### mobile-2.29.5

- **New Features**
  - **DoH Server in Host Rules**: DNS over HTTPS servers can now be configured in the `[Host]` section of profiles.
  - **Proxy Group Icon URL Parsing**: Proxy groups now support parsing the `icon-url` parameter (UI display not yet supported).
  - **Quoted Proxy Names**: Proxy names wrapped in quotes are now fully supported in lookup, validation, and UI display.

- **Fixes**
  - Fixed DNS leak caused by real IP queries.
  - Fixed Volley queue bottleneck that slowed down external resource downloads.

- **Improvements**
  - Updated embedded GeoIP database.

### mobile-2.29.4

- **UI & Theme**
  - Aligned more UI components with Material 3 Expressive design (Dashboard, Profiles, ProxyGroups FABs, Hosts list, DoH override settings).

- **Fixes**
  - Fixed IPv6 DNS not being used.
  - Fixed dynamic color theme not applying in MainActivity.

### mobile-2.29.3

- **New Features**
  - **Smart Proxy Group**: Surge configuration files with `smart` proxy group type can now be imported (treated as `url-test`/`auto` type as a temporary compatibility solution).
  - **DNS Host Rule Enhancement**: Host rules now apply to proxy server domains (previously only applied to target domains).
  - **Custom DNS Port**: DNS server host rules now support custom port numbers.

- **Fixes**
  - Fixed traffic list auto-scrolling issue when data updates.

- **Improvements**
  - **Performance**: Fixed throughput degradation introduced in previous versions and further optimized network performance.

### mobile-2.29.2

- **New Features**
  - **USER-AGENT Rule**: Support routing HTTP traffic based on User-Agent headers with wildcard pattern matching. Requires Android 10+ and VPN HTTP Proxy enabled.
  - **Dashboard Interaction**: Tap network speed card to open traffic list sorted by speed; tap traffic usage card to open list sorted by total usage.
  - **VPN HTTP Proxy Toggle**: New setting to enable/disable HTTP proxy functionality (Android 10+ only).
  - **Recent Request Quick Access**: Network speed list now supports viewing request details directly.
- **UI & Theme**
  - New Material3 theme design.
  - Fixed occasional theme switching issues.
  - Fixed external resources menu opening animation.
  - SSHDump settings now auto-scroll and highlight on navigation.
- **Fixes**
  - Fixed theme settings state loss issue.
  - Improved Snell protocol compatibility.
  - Optimized profile save logic to preserve partial configs.

### mobile-2.29.1

- **New Features**
  - **SplashScreen**: Added Android 12+ SplashScreen API support with animated vector icon.
  - **Batch Import**: Support batch importing multiple profile files via SAF (Storage Access Framework) with concurrent parsing.
  - **Hysteria2 URI**: Support importing Hysteria2 proxy directly via `hysteria2://` and `hy2://` URI schemes.
  - **WireGuard**: Added IPv6 support and in-tunnel DNS resolution with TTL cache.
- **Fixes**
  - Fixed Snell connection error when using some PSK.
  - Fixed false unsaved changes prompt in ProfileEditor after saving.
  - Fixed crashes caused by double close issues in WireGuard.
- **Improvements**
  - Updated GeoIP database.

### mobile-2.29.0

- **New Features**
  - **IPv6**: Full IPv6 support, supports proxy forwarding for TCP/UDP/ICMPv6 traffic.
  - **IPv6**: Added IPv6 related configuration options in Override settings.
- **Improvements**
  - **Performance**: Optimized domain rule matching performance and DNS resolution efficiency.
  - **Performance**: Improved multi-threading security and reduced JNI call overhead.
  - **UI**: Fixed profile editor error message overflow issue.
- **Fixes**
  - Fixed duplicate IP display issue for local proxy addresses.
  - Fixed ProfileEditorActivity OOM issue.
  - Fixed DashboardFragment NPE issue.
  - Fixed getFetchProfileTimeout number format exception.
  - Standardized log tags.

### mobile-2.28.1

- **New Features**
  - **Profile Editor**: Added search support with highlight, navigation, and auto-scroll.
  - **GeoIP**: Supported importing external `.mmdb` database files via system file picker.
  - **DNS**: Supported multiple servers in DoH override config.
  - **DNS**: Added TTL-based in-memory cache support for DoH resolver.
  - **Proxy**: Supported Shadowsocks 2022 password with identity format (`password:identity`).
- **Improvements**
  - **Speedometer**: Improved core logic and correctly handle redirection response codes.
  - **Profile List**: Optimized "NEW" label display logic to show only when content changes.
  - **GeoIP**: Updated built-in GeoIP database file.
  - **Translations**: Updated and improved all supported languages.

### mobile-2.28.0

- **New Features**
  - Added support for the [Snell](./profile-format/proxy/external-proxy/snell) proxy protocol.

### mobile-2.27.1

- **New Features**
  - Added support for [logical rules](./profile-format/rule/logical) (AND, OR, NOT).
  - Better handle profile content which wrap string value in quotes.
  - Support import anytls:// uri directly.

### mobile-2.27.0

- **New Features**
  - Added support for the [anytls](./profile-format/proxy/external-proxy/anytls) proxy protocol.
  - Updated LAN profile editor UI: enlarged the editor and added line number display support.
  - In-app profile editor now supports profile keyboard highlight.
  - In-app profile editor now supports IME scroll animation on Android 11+ devices.
  - Logcat & recent request UI now support displaying decoded IDN domains.

### mobile-2.26.2

- **Fixes**
  - Fixed Hysteria2 port-hopping
  - Fixed Hysteria2 type not displayed in proxy list

### mobile-2.26.1

- **Fixes**
    - Fixed profile editor text selection not aligned in LAN profile manager website

### mobile-2.26.0

- **New Features**
    - Added support for shadowsocks 2022(`2022-blake3-aes-128-gcm` & `2022-blake3-aes-256-gcm`) and [hysteria2](./profile-format/proxy/external-proxy/hysteria2) proxy support
    - Support Upload/Edit/Copy/Rename/Delete profile in new added web server in LAN, try it at the top right corner in profile list menu

### mobile-2.25.5

- **New Features**
  - Added support for multiple DoH servers in a profile. Surfboard queries domains in parallel and uses the fastest response.
- **Fixes**
  - Fixed version checker time display error.

### mobile-2.25.4

- **New Features**
  - Added built-in app updater.
  - Added support for proxy names enclosed in single/double quotes.
- **Changes**
  - Minimum OS: Android 7.0+ (Dropped 5.x & 6.0).
  - Updated built-in GeoIP database.
- **Fixes**
  - Fixed LoadingIndicator UI issues.

### mobile-2.25.3

- Added support for long-pressing to view proxy info in the proxy list.
- Implemented Material You style loading indicator instead of a progress bar.
- Fixed pure dark theme not working.
- Added dashboard empty state UI.
- Prompt to add quick tile after VPN starts.

### mobile-2.25.2

- Added support for the `keepalive` parameter in WireGuard proxies.
- Added support for a transparent three-dots navigation bar.
- Fixed crashing on lower Android versions.
- Added support for keeping app data when uninstalling.

### mobile-2.25.1

- Fixed statusBar/navigationBar color issues on versions prior to Android 15.
- Fixed launch screen size and cropping.
- Adapted homepage to display cutouts.

### mobile-2.25.0

- Added support for Android 16.
- Updated public IP fetching API.
- Enabled FTP server on lower Android versions.
- Fixed logcat viewer open animation.
- Fixed splash screen and app theme.
- Updated embedded GeoIP library.
- Added support for 16KB page size.
- Unified toolbar divider/elevation/color.
- Fixed launch screen theme.
- Updated translations.

### mobile-2.24.10

- Fixed a crash.

### mobile-2.24.9

- Integrated Conscrypt to enable TLS 1.3 support on lower Android versions.
- Added notification chronometer toggle setting.
- Added QUIC protocol support for MISC rules.
- Fixed logcat viewer UI issues on Android 15+.
- Updated integrated GeoIP library file.

### mobile-2.24.8

- Bug fixes.

### mobile-2.24.7

- Added support for displaying panel entrance in profile list actions.
- Updated proxy group selection UI.

### mobile-2.24.6

- Fixed Wireshark sshdump crash.

### mobile-2.24.5

- Fixed Android 15 crash in some subpages.
- Updated GeoIP library file.
- Updated translations.

### tv-1.0.3 

- Added support for profile fetch timeout configuration.

### tv-1.0.2

- Fixed settings crash on Android 8.0.
- Updated translations.

### tv-1.0.1

- Added launcher entrance for non-Leanback devices.
- Added support for public IP display.
- Fixed crash when deleting the last profile.

### mobile-2.24.4

- Added location permission explanation to meet Google Play policy requirements.
- Adapted to Android 15.
- Updated translations.
- Bug fixes.

### tv-1.0.0

- First version.

### 2.24.3

- Display proxy group name in logs.
- Added support for modifying profile fetch timeout in settings.
- Added support for temporarily disabling bypass mode and remembering the configuration.
- Bypass list sort mode configuration is now remembered.
- Improved profile compatibility.
- Reduced APK size.
- Removed GMS QRCode scanner.
- Bug fixes.

### 2.24.2

- Display proxy group name in logs.
- Added support for modifying profile fetch timeout in settings.
- Added support for temporarily disabling bypass mode and remembering the configuration.
- Bypass list sort mode configuration is now remembered.
- Improved profile compatibility.
- Reduced APK size.
- Removed GMS QRCode scanner.
- Bug fixes.

### 2.24.1

- Fixed VPN start failure if a WireGuard proxy is included.
- Added compatible mode in bypass config list; fixed list item click issues.
- Added more profile content checks.
- Replaced some toasts with snackbars.
- Included hidden proxy group proxies in global mode by default.
- Bug fixes.

### 2.24.0

- Fixed DoH not working issue.
- Fixed tablet issue where profile content was not displayed in landscape.
- Bug fixes.

### 2.23.4

- Made recursive `include-other-group` independent of definition sequence.
- Fixed dialog transition.
- Fixed LAN multicast sometimes not working if `udp-policy-not-supported-behaviour` was set to `REJECT`.
- Fixed crash caused by manual external resource fetch failure.

### 2.23.3

- Added UI for manually editing hosts.
- Improved DNS response printing.
- Changed accessibility mode back to manual.

### 2.23.2

- Added support for `preshared-key` parameter in WireGuard.
- Improved profile compatibility.
- Improved accessibility compatibility.

### 2.23.1

- Improved profile compatibility.
- Bug fixes.

### 2.23.0

- Added ARMv8 crypto extension support to improve SS throughput performance.
- Added UDP label in proxy list to indicate UDP relay support.
- Added support for Android 12L+ activity embedding.
- Updated Japanese/Korean translations.
- Improved profile compatibility; `include-all-proxies` now only includes proxies under the `[Proxy]` section.
- Improved profile import error prompts.
- Fixed slight memory leak in simple-obfs.
- Bug fixes.

### 2.22.9

- Improved accessibility compatibility.
- Improved profile compatibility.
- Bug fixes.

### 2.22.8

- Fixed public IP value issue.
- Fixed theme display issue.

### 2.22.7

- Used DNS over HTTPS in profile fetcher to handle DNS pollution issues.
- Added "Masked from recent tasks" option.
- Added "Hide from recent tasks" option.
- Bug fixes.

### 2.22.6

- Added NAT detection tool.
- Bug fixes.

### 2.22.5

- Added support for sort mode in bypass config.
- Fixed tile issue.
- Added MTU option in settings.
- Fixed SSID/BSSID issue when Surfboard is in the background.
- Made `policy-regex-filter` support partial matching with `include-all-proxies` and `include-other-group`.

### 2.22.4

- Fixed DNS query issue on Android 14.
- Fixed proxy group speed test not working.
- Fixed issues with some VMess proxies.

Issues above were introduced in 2.22.1 and 2.22.3.

### 2.22.3

- Enabled support for pure dark in dynamic color themes.
- Improved profile compatibility.
- Synchronized proxy test results across different proxy groups.
- Bug fixes.

### 2.22.2

- Bug fixes.

### 2.22.1

 - Added pure dark theme support.
 - Bug fixes.

### 2.22.0

- Added [WireGuard](./profile-format/proxy/external-proxy/wireguard) proxy support.
- Added `include-other-group` support.
- Ignored Ponte proxy.
- Updated embedded GeoIP library.
- Bug fixes.

### 2.21.5

- Fixed theme change not working on some devices.
- Fixed public IP card displaying IPv6 address format.
- Updated translations.
- Fixed window background color error.
- Bug fixes.

### 2.21.4

- Fixed Switch media import crash introduced in the previous version.
- Improved VPN opening speed.
- Bug fixes.
- Updated translations.

### 2.21.3

- Added support for using FTP to modify profiles list.
- Bug fixes.

### 2.21.2

- Added support for auto-zoom in GMS QRCode scanner.
- Bug fixes.

### 2.21.1

- Supported `force-remote-dns` and `enhanced-mode` in `PROCESS-NAME` rules.
- Fixed tile click not working on Android 14.
- Bug fixes.

### 2.21.0

- Added support for some [MISC rules](./profile-format/rule/misc). 
  - With `IN-PORT` and `SRC-IP`, you can now control traffic from LAN proxies more easily.
  - For more info, please check the [manual](https://getsurfboard.com/docs/profile-format/rule/misc).
- Added support for compact profile list.
- Unified menu icon UI.
- Updated bottom sheet peek height.
- Displayed remote client info from LAN proxy in logcat.
- Adapted to Android 14.

### 2.20.10

- Bug fixes.
- Ignored invalid proxies when importing multiple URIs.
- Removed sponsor entrance.

### 2.20.9

- Bug fixes.
- Displayed private IP in sshdump card.
- Improved VMess URI compatibility.

### 2.20.8

- Fixed import profile compatibility issues.
- Avoided closing UI when toggling tile.
- Fixed update profile notification issue.
- Fixed private IP and DNS not displaying when starting VPN from tile.
- Improved GeoIP compatibility.
- Bug fixes.

### 2.20.7

- Bug fixes.
- Updated translations.

### 2.20.6

- Supported bypassing TLS verification when fetching profiles and external resources.
- Printed package name in DNS log.
- Avoided toasting when starting VPN.
- Fixed subnet rule bugs.
- Bug fixes.

### 2.20.5

- Bug fixes.

### 2.20.4

- Fixed in-app update crashing.

### 2.20.3

- Added changelog entrance in-app.
- Allowed installation on SD card.
- Bug fixes.

### 2.20.2

- Profile content: Added support for [subnet type rules](./profile-format/rule/subnet).
- About settings: Added new version checking for non-Google Play installations.
- Bug fixes.

### 2.20.1

- Profile content: Added support for [subnet type rules](./profile-format/rule/subnet).
- About settings: Added new version checking for non-Google Play installations.
- Bug fixes.

### 2.20.0

- Updated profile list UI:
  - Added suggestion chip.
  - Added sponsors entrance in footer.
  - Added manual entrance when empty.
- Added app widget support: Public IP, DNS, and Private IP.
- Updated app shortcut icon.
- GeoIP library now supports auto-update.
- Bug fixes.

### 2.19.4

- Supported querying IP location in tool list.
- Supported scanning QRCode from gallery.
- Caught WebView core missing exception.
- Automatically restart VPN when switching selected profile.
- Changed QRCode library to reduce APK size.
- Supported displaying external resource timeout messages when fetching profiles.
- Updated translations.
- Allowed copying URL in settings.
- Fixed UI issues.
- Bug fixes.

### 2.19.3

- Fixed profile item menu focus issue on TV devices.
- Updated profile editor library version.
- Added detection for TLS handshake failure due to Client/Server time mismatch.
- Added toolbar divider.
- Updated handler UI for bottom sheet.
- Always show labels in bottom navigation bar.
- Supported using editor to view external resource content (policy path/rule set/domain set).
- Fixed VPN time ticker running when VPN is not started.
- Updated UI details for Android TV devices.
- Fixed duplicated notification actions.
- Fixed proxy list alignment issue.
- Added Cloudflare speed test entrance in tools list.

### 2.19.2

- Improved Trojan/VMess URI compatibility.
- Fixed UI overlay issue.
- Uploaded bypass VPN setting description for better understanding.
- Fixed Android TV speed test icon focus issue.
- Bug fixes.

### 2.19.1

- Added support for batch updating profiles.
- Added support for pinning profiles.
- Re-added bypass VPN toggle setting.
- Supported displaying network error info when import profile failed due to external resource failure.
- Bug fixes.
- Fixed some translations.

### 2.19.0

- Fixed FD leak caused by IPC protect.
- Fixed OOM caused by editor.
- Enlarged proxy list item maximum width.
- Bypass list supports case-insensitive search.
- Supported detecting multiple proxies with the same name but different content.
- Bug fixes.
- Updated translations.

### 2.18.8

- Fixed Android 13+ issue introduced in 2.18.7.

### 2.18.7

- Supported `test-timeout` parameter.
- DomainSet uses binary search list instead of HashMap; search speed is slower, but memory consumption is lower.
- Applied some `skip-proxy` rules on TUN interface on Android 13+.
- Re-enabled recent request entrance.
- Fixed UI issues on 7-inch tablets.
- Bug fixes.
- Fixed SS proxy server domain not querying through DoH.
- Fixed DNS query log error.

### 2.18.6

- Bug fixes.

### 2.18.5

- Fixed TCP KeepAlive toggle not working.
- Added session ID in logcat.
- Updated translations.
- Improved profile import.

### 2.18.4

- `include-all-proxies` now includes all proxies in `[Proxy]` and `[Proxy Group]`, including external proxies.
- Added TCP keep-alive toggle for proxies in settings.
- Displayed last exit reason in developer options UI.
- Caught profile decode exception instead of returning success.
- Reduced APK size.
- Bug fixes.

### 2.18.3

- Improved embedded profile editor performance on huge profiles.
- Fixed crashes.
- Updated translations.

### 2.18.2

- Supported sharing profile via QRCode.
- Dashboard UI supports dynamic column size; added back NavigationRailView.
- Attempted to fix 'too many open files' issue.
- Added FD count display in developer options UI.
- Reduced APK size.
- Supported unofficial `allowInsecure` parameter in Trojan URI.
- Bug fixes.

### 2.18.1

- Fixed STUN NAT.
- Updated translations.
- Bug fixes.

### 2.18.0

- Supported UTLS.
- Supported bypass config import/export.

### 2.17.6

- Modified some setting entrances.
- Bug fixes.

### 2.17.5

- Bug fixes.

### 2.17.4

- Fixed issue where network sometimes did not switch from mobile to WiFi.
- Fixed ProxyGroup tabs scrolling issue introduced in 2.17.3.
- Reruns url-test/fallback group speedometer when network changes.
- Improved save profile error message display.
- Fixed speedometer direct test failure.
- Bug fixes.
- Updated translations.

### 2.17.3

- Rewrote speedometer module.
  - Supports synchronizing test results between different tabs.
  - Supports sorting by default/delay/name.
  - Supports auto-sorting after test finishes.

### 2.17.2

- Supported `fallback` group type.
- Improved Android TV experience.
- Updated translations.
- Bug fixes.

### 2.17.1

- Supported `include-all-proxies` standard in proxy group.
- Improved UI compatibility with Samsung tablet sidebar.
- Improved UI compatibility with Android 13 foldable phone bottom bar.
- Added bottomBar support in profile editor.
- Bug fixes.

### 2.17.0

- Dashboard: Long press to hide card, or toggle card visibility in the top right menu.
- Added public IP visibility toggle animation.
- Updated some displayed text.
- Removed some profile URL format checks for better compatibility.

### 2.16.5

- Fixed OOM issue caused by DoH function.
- Adapted to Android 13 per-app language settings.
- Fixed empty local proxy card issue.
- Added OOM monitor debug function.
- Made panel dialog content URL and email clickable.
- Reduced APK size.
- Disabled "Hide VPN notification" setting on MIUI.
- Supported clicking sshdump bar in dashboard to open VPN settings.

### 2.16.4

- Fixed some OOM issues.
- Fixed speed curve freezing when speed is zero.
- Updated translations.
- Updated embedded GeoIP library.
- Displayed LAN IP in local IP card UI.
- Respected ruleSet/domainSet sequence.

### 2.16.3

- Bug fixes.
- Added VMess username format validation.
- Updated switch preference UI.

### 2.16.2

- Added profile sub-menu support.
- Bug fixes.
- Adapted to Android 13 `excludeRoute` method.
- Added SO library missing detection.
- Reduced suffix domain rule memory usage.
- Fixed MIUI gesture bar color.
- Supported long-press on IP card to copy IP.
- Updated translations.

### mobile-2.16.1

- Supported [panel](./profile-format/panel/static).
- Fixed Shadowsocks protocol crash issue.

### 2.16.0

- Fixed connection count issue.
- Adapted to Android 13 notification permission request.
- Updated "Start on Boot" logic.

### 2.15.3

- Fixed some memory leak issues.
- Fixed bugs.

### 2.15.2

- Tried to fix connection count issue by not using protect API.
- Added unsupported YAML format profile detection.
- Compatible with number values with unit suffixes in profile content.
- Bug fixes.
- Updated translations.

### 2.15.1

- Displayed native process memory consumption in developer UI.
- Added Nintendo Switch media import support (Android 10+).
- Updated shortcut icon shape.
- Moved sshdump into VPN settings.
- Updated translations.
- Bug fixes.

### 2.15.0

- Added new traffic list UI.
- Supported websocket in Trojan protocol.
- Reverted to previous dark icon.

### 2.14.0

- Reduced VPN CPU usage.
- Added more notification settings.
- Added recommended DoH server list.
- Added export log in tool list.
- Updated embedded GeoIP library.
- Added document entry in external resources UI.
- Updated translations.

### 2.13.4

- Fixed tile not working on ColorOS.
- Hidden VPN notification badge icon.
- Fixed timeout when applying 'force-remote-dns' on direct rule domain.
- Supported decoding 'persistent' param in load-balanced group.

### 2.13.3

- Added custom GeoIP database support.

### 2.13.2

- Optimized DOMAIN-SET memory usage.

### 2.13.1

- Improved DOMAIN-SET performance.
- Improved proxy group UI performance.

### 2.13.0

- Supported [DOMAIN-SET](./profile-format/rule/domainset) rule.
- Fixed force-remote-dns setting not working for domain rules in RULE-SET.
- Added Korean language support.

### 2.12.6

- Updated public IP batch fetch.
- Supported displaying flag emoji on public IP card.
- Tried to fix traffic loop if proxy host is IP format.
- Better handling of horizontal orientation.

### 2.12.5

- Fixed setting crash issue.

### 2.12.4

- Improved tablet UI.
- Bug fixes.

### 2.12.3

- Supported load-balance proxy group.
- Process rule supported wildcard matching.
- Bug fixes.

### 2.12.2

- Moved Google API checking to tools list.
- Updated tools list UI.

### 2.12.1

- Fixed Google API availability checking crash.

### 2.12.0

- Added Google API availability checking.
- Added invalid managed config URL FAQ entrance.
- Disabled sshdump on Android 7 and lower.
- Supported dynamic UI translation changes on the fly.

### 2.11.4

- Added GMS QRCode scanner support.
- Improved DNS IP display outside mainland China.
- Fixed public IP display issue.
- Updated profile menu item sequence.
- Fixed DoH server verification exception.
- Added Android TV App entrance (still using mobile UI).
- Added private IP card in dashboard.
- Updated GeoIP library.
- Added more theme support.

### 2.11.3

- Supported drag and drop feature in profile list UI.
- Added Wireshark sshdump support in tools list.
- Added DnsPod DoH server in embedded profile template.
- Bug fixes.

### 2.11.2

- Better wildcard match for `skip-proxy`, `always-real-ip`, and host rules.
- Added VPN toggle toast.
- Improved public IP API usability.
- Changed editor newline symbol for better compatibility.
- Fixed theme setting crash on lower version devices.
- Fixed change theme not working on lower version devices.
- Fixed self-traffic handle error.

### 2.11.1

- Added allowing bypass VPN setting.
- Disabled text highlight in embedded profile editor to improve performance.
- New theme setting UI; supports devices lower than Android 12.
- Bug fixes.
- Updated translations.

### 2.11.0

- Supported changing theme palette.
- Supported overriding [doh-server](https://getsurfboard.com/docs/profile-format/general/doh_server) config in settings.
- Improved VPN start speed when using huge profiles.
- Supported toggling offline/disabled app display in bypass app list.
- Fixed fetch profile timeout if it contains self URL as policy path URL.
- Improved recent requests list performance; supports fast scroll.
- Updated translations.

### 2.10.2

- Changed default `vmess-aead` value to true.

### 2.10.1

- Supported profile URL as policy path URL.
- Fixed profile editor save failed still showing as success.
- Fixed network unavailable if using global outbound with zero proxies profile.
- Removed override `vmess-aead` setting; please use [vmess-aead](/docs/profile-format/proxy/external-proxy/vmess) in profile instead.
- Changed profile list sort to natural order.
- Added more protocol recognition in logcat and recent requests.
- Updated translations.

### 2.10.0

- Added `doh-server` support.
- Added FCM diagnostics entrance in developer options.
- Updated translations.

### 2.9.12

- Fixed public IP card random crash issue.
- Fixed installation issue on devices without a camera.

### 2.9.11

- Used MLKit QRCode scanning instead of ZXing.
- Added Developer Options UI:
  - Support viewing memory usage, triggering garbage collection, and exporting memory snapshots.
  - Support exporting log files.
- Unified browser open method.
- Added translator contributor list.
- Updated translations.
- Fixed some VMess URI import failures.
- Supported HTTP 301 in external resource management.
- Supported Android 13 themed app icons.

### 2.9.10

- Supported overriding `http-listen` and `socks5-listen` in profiles.
- Supported HTTP 30X redirection when fetching external resources.

### 2.9.9

- Fixed SS URL Base64 decode error.
- Added Google Play AAB support.
- Used online sponsor page.
- Updated translations.
- Bug fixes.

### 2.9.8

- Bug fixes.

### 2.9.7

- Added `udp-policy-not-supported-behaviour` support.
- Rewrote external resource manager.

### 2.9.6

- Profile editor: Performance improvements, added more highlight support.
- Added `internet-test-url` support.
- Compatible with VMess proxies whose WS header value is wrapped with quotes.
- Updated translations.

### 2.9.5

- Added traffic statistics card in dashboard (counts only a single session).
- Added traffic statistics mode in settings; affects notifications and traffic card.
- Toggling notification tile without closing panel.
- Supported Google Play In-App Update.
- Updated libuv to 1.44.1.
- Updated translations.

### 2.9.4

- Added AppCenter & Breakpad.
- Reverted outbound UI.
- Added new manual entrance.
- Changed public IP fetching API.
- Updated translations.

### 2.9.3

- Fixed crash when local proxy address is in use.
- Updated outbound mode card UI.
- Fixed crash when upgrading from v1.2.4.

### 2.9.2

- Added local proxy support: HTTP and SOCKS5.
- Updated dashboard UI.
- Enabled LAN traffic filter setting.

### 2.9.1

- Refetched public IP info when changing outbound mode.
- Fixed issue where changing global proxy did not update public IP info.
- Fixed crash caused by VPN quick starting twice.
- Fixed crash when viewing huge ruleSet/policyPath lists.
- Added ChangeLog dialog when clicking version code.
- Fixed random GeoIP crash on Android 5/6.
- Added sponsors list.

### 2.9.0

- Added auto-fix for DNS poisoning.
- Fixed tile not working on some devices.
- Small UI changes.
- Bug fixes.

### 2.8.9

- Fixed profile serializable crash.
- Removed Flurry.
- Used Crashlytics instead of Sentry.

### 2.8.8

- Updated translations.
- Fixed splash screen top-left corner frame.
- Optimized memory usage caused by huge profile/ruleSet/policyPath.
- Added quick change proxy group selection UI.
- Improved editor launch performance.
- Added setting to update profiles after VPN established.
- Bug fixes.

### 2.8.7

- Avoided opening VPN causing ADB WiFi reconnect.
- Updated all profiles after VPN started.
- Fixed crash.
- Updated translations.

### 2.8.6

- Updated translations.
- Bug fixes.

### 2.8.5

- Added app shortcut support.
- Added Deeplink support:
  - `surfboard:///toggle`
  - `surfboard:///start`
  - `surfboard:///stop`
  - `surfboard:///install-config?url=[encoded_profile_url]`
- Bypass config supports batch operations.
- Supported setting to use external editor.
- Fixed manual profile update not refreshing last modified time.
- Added change language animation.

### 2.8.4

- Added more transition animations.
- Language changes take effect without restart.
- Updated editor font.
- Fixed navigation bar overlay issue in some UIs.
- Updated translations.
- Bug fixes.

### 2.8.3

- Editor supports some Emacs key maps: Ctrl + [Shift] + N/P/F/B/A/E.
- Proxy list supports scrolling to selected proxy.
- Updated translations.
- Fixed menu item repeat issue.

### 2.8.2

- Profile Editor:
    - Added highlight support.
    - Added redo/undo support.
    - Added new empty profile support.

### 2.8.1

- Supported embedded editor.
- Small UI changes.

### 2.8.0

- Material Design 3.
- This version may be buggy and won't be released on Google Play until stable. Use at your own risk.

### 2.7.9

- Bug fixes.

### 2.7.8

- Multiple proxy import now only supports dividing with newline; space and vertical bar are no longer supported.
- Updated Vietnamese translation.
- Fixed crash.

### 2.7.7

- Rewrote WebDAV synchronization module.
- Show profile update option even if managed config URL is invalid.
- Changed VMess/Trojan proxy default `udp-relay` value to false.
- Fixed crash when updating invalid profiles.
- Fixed VMess URI compatibility.
- Bug fixes.

### 2.7.6

- Removed Direct/Reject proxy in global proxy group.
- Cloned profile as editable profile with managed config removed.
- Excluded unsupported proxy URIs (like `vless://xxx`) when importing.
- Changed default proxy column size to middle.

### 2.7.5

- Fixed SAF editing not triggering profile list refresh.
- Bug fixes.

### 2.7.4

- Supported `vmess-aead` parameter in VMess proxy config.
- Added DoH detection.
- Bug fixes.
- Use `vmess-aead` parameter to define per-proxy AEAD setting; if not defined, the default value in settings will be used.
- For profile format details, please check the sample profile in the top right corner of the profile list.

### 2.7.3

- Supported Always-ON-VPN setting.
- Generated new profile name when re-importing existing profile.
- Improved ICMP/UDP traffic handling efficiency when using profiles with many rules.
- Supported hiding system apps in bypass config.
- Prompted to restart VPN after bypass config changed.
- Added disable notification checking in settings.
- Fixed active count flickering issue.
- Enabled `force-remote-dns` by default.
- New profile update strategy.

### 2.7.2

- Supported `always-real-ip`.
- Supported decoding SNI parameter and proxy name from Trojan URI.
- Enabled `udp-relay` in VMess/Trojan proxy by default.
- Blocked DoT traffic by default.
- Updates all profiles when app launches.
- Supported decoding `internal.example.com = server:syslib` in `[Host]` section.
- Supported domain suffix in `skip-proxy` config.
- Improved import profile error prompts.
- Added `always-real-ip = stun.l.google.com` in `[General]` section to fix Google Voice dialing issue; proxy must support relaying UDP traffic.

### 2.7.1

- Kept proxy order from proxy group which contains policy path and normal proxies.
- Updated translations.
- Bug fixes.

### 2.7.0

- Improved profile name guessing when imported from URL.
- Fixed rule count error when including multiple rulesets with the same source.
- Removed disk cache when removing external resource.
- Fixed IP type Trojan proxy import issue.

### 2.6.9

- Improved huge profile compatibility.
- Improved TLS proxy compatibility.
- Improved profile decode speed.
- Treated `REJECT-TINYGIF` as `REJECT` rule (due to Android not supporting MITM).
- Added Surge manual entrance in tools tab.

### 2.6.8

- Fixed global group sequence not following profile content.
- Fixed network speed display issue on 32-bit devices.
- Reset all TCP connections when changing outbound mode.
- Fixed proxy count error in some policy path profiles.
- Fixed some crashes when upgrading from GP version.
- Bug fixes.

### 2.6.7

- Fixed ruleSet/policyPath too huge causing crashes.
- Fixed network error causing crashes.
- Fixed custom URI scheme not working.

### 2.6.6

- Allowed displaying invalid profiles; you are free to delete or modify them.
- Moved external resource manager entrance to a lower location.
- Used `force-remote-dns` in global outbound mode by default.
- Cached DNS cache when toggling VPN, changing outbound mode, and changing proxy group selection.
- Supported batch deleting unused external resources.
- Bug fixes.

### 2.6.5

- Added external resources manage UI.
- Speeded up notification bar tile toggle initial time.
- Used https://github.com/Loyalsoldier/geoip as embedded GeoIP library.
- Updated URL format validator.
- Bug fixes.

### 2.6.4

- Added "Force remote dns" toggle in settings.
- Scrolls to new position when cloning/renaming profile.
- Checked invalid VMess URL format.
- Bug fixes.

### 2.6.3

- Added 'NEW' badge for new profiles.
- Uses `FINAL` rule to fetch public IP info if `FINAL` rule is defined.
- ICMP: return fake ICMP reply if matching FORWARD policy; return dest unreachable if matching REJECT policy.
- Print debug info in logcat if clicking connection count card when VPN is opened.
- Minor UI updates.

### 2.6.1

- Traffic with unsupported protocols will be rejected by default.
- UDP reject will be handled by returning ICMP port unreachable by default.
- Warned about invalid profile URLs when importing.
- Fixed some connection count issues.
- Added more restart VPN prompts.
- Hidden network speed status bar icon toggle on MIUI devices.
- Bug fixes.

### 2.6.0

- Fixed crash.
- Supported disabling logcat output in settings.

### 2.5.9

- Fixed some memory/connection leak issues.

### 2.5.8

- Fixed VMess/Netflix compatibility issue caused by IPv6.
- Fixed crashes.
- Printed warning log when rejecting traffic.
- Supported scanning ss/vmess/trojan/http/https/surfboard/surge/surge3 format QRCodes.

### 2.5.7

- Fixed crashes.
- Improved VMess websocket compatibility.
- Updated Persian language.

### 2.5.6

- Fixed speedtest issue.
- Bug fixes.

### 2.5.5

- Updated Persian language.
- Fixed Telegram using direct rule issue.

### 2.5.4

- Fixed auto group speed test not working.
- Reset all existing TCP connections when changing proxy group selection.
- Avoided forward proxy traffic deadlock.
- Fixed crash caused by long filenames.

### 2.5.3

- Fixed speed test issue.
- Supported Basic Auth in profile URL.

### 2.5.2

- Fixed speed test issue.

### 2.5.1

- Fixed speed test instability.
- Fixed fetching public IP error when used with other VPNs.
- Added VMess AEAD hint when first used.
- Added warning when new profile subscribe URL is from localhost.

### 2.5.0

- Fixed WebDAV synchronization issue with box.com.
- Updated dashboard UI.
- Updated MaxMind GeoIP2Lite library.
- Bug fixes.

### 2.4.9

- Added WebDAV synchronization support.
- Fixed crash when restarting VPN after renaming profile.
- Fixed fetching IP info failure after VPN established.
- Improved save profile speed.
- Fixed update profile last modified time not changing.

### 2.4.8

- Improved UI compatibility with tablet devices.
- Added network speed display on status bar icon.
- Added Public IP visibility toggle.
- Prompted to restart VPN when selecting profile.
- Bug fixes.

### 2.4.7

- Fixed profile import issue caused by `policy-regex-filter`.
- Improved profile name guessing from URL.
- Fixed UI tab double click issue.
- Fixed profile name containing slash causing crash.
- Updated sample.conf.
- Bug fixes.

### 2.4.6

- Bug fixes.

### 2.4.5

- Supported `policy-regex-filter` and `hidden` in proxy group.
- Fixed global outbound making network unavailable.
- Hidden notification in lockscreen.
- Made VMess AEAD disabled by default.
- Updated UI.
- Bug fixes.

### 2.4.4

- Supported `udp-relay` in socks5/shadowsocks/vmess/trojan proxy.
- Fixed import VMess URL failure if it contains a slash.
- Fixed some crash issues.

### 2.4.3

- Improved traffic throughput.
- Updated bypass apps UI, added search support.
- Fixed SS proxy with domain causing stop VPN failure.
- Updated UI.

### 2.4.2

- Fixed policy path issue.
- Added Indonesian support.
- Improved profile decode performance.
- Fixed huge profile causing crash.
- Only used English app entrance name.

### 2.4.1

- Fixed Gradle 7.0.1 causing R8 error.
- Updated libuv/v2fly library.

### 2.4.0

- Fixed SOCKS5 proxy not working without authorization.
- Added policy-path support.
- Supported `surge3:///install-config?url=xxx`.
- Supported enhanced mode domain rules.
- Supported decoding http/socks5 proxy as TLS-based proxy.
- Updated GeoIP library.

### 2.3.5

- Fixed some profile import issues; supported more import formats.
- Fixed column size not synchronizing between proxy group tabs.
- Fixed notification click not working.
- Don't count speedometer into active TCP connection count.
- Changed UI back to 4 tabs in main UI.

### 2.3.4

- Added fuzzy search in recent requests UI.
- Updated item UI in recent requests.
- Sort bypass apps by toggle state.
- Supported `trojan://` proxy URL.
- Supported importing multiple proxy URLs divided by space, vertical line, and enter.
- Supported switching app launcher title to English.
- Supported proxy column size switch.

### 2.3.3

- Added active connection count display in dashboard.
- Supported `vmess://` and `ss://` URLs.
- Added Profile FileProvider support.
- Added VMess AEAD support settings.

### 2.3.2

- Supported VMess AEAD.
- Supported long press to copy traffic info in recent request list.
- Fixed update profile last modified time not changing.
- Fixed profile modify not working.
- Updated translations.

### 2.3.1

- Fixed open VPN failure with rule-set profile.

### 2.3.0

- Added `skip-proxy` config support.
- Fixed change global proxy not working when VPN is on.
- Added direct proxy in global outbound mode.
- Added tools tab.
- Supported custom DNS server port in `dns-server` config.
- Supported decoding 1/0 as Boolean in profile.
- Fixed long profile list selection duplicate issue.
- Bug fixes.

### 2.2.1

- Added skip TLS verify setting.
- Fixed whitelist mode not working issue.

### 2.2.0

- Added bypass config support.
- Reduced APK size.
- Added `proxy_test_url` support.
- Added profile sample in profile list menu.

### 2.1.0

- Added recent request support.
- Added profile viewer (editing not supported yet).
- Integrated QRCode scanner, no need to download ZXing scanner.

### 2.0.2

- Updated all locale app names to [Surfboard].
- Fixed crash issue on Android 7.0 and lower versions.
- Updated light theme UI, supported switching theme in settings.
- Fixed global outbound speed test not working.
- Fixed crash when VMess proxy name is boxed with double quotes.
- Fixed UI issues.

### 0.9.19

- Fixed network metered issue on Android 10.
- Fixed speed test issue.
- Allowed fetching profile using current profile.
- Added `test-timeout`/`internet-test-url`/`proxy-test-url` support.
- Remembered proxy group toggle state.
- Avoided displaying toast when fetch toast failed.

### 0.9.18

- Rewrote TCP handler for better memory usage.
- Added proxy group toggle function.
- Added Notification Channel Setting entrance.
- Bug fixes.

### 0.9.16

- Fixed SS TCP speedtest issue.
- Added Tile and app shortcut support.
- Fixed email feedback crash.
- Updated speedtest UI.
- Bugs fixed.

### 0.9.14

- Improved throughput performance (Up to 300Mbps+).
- Bugs fixed.

### 0.9.13

- Fixed second launch crash issue.
- Updated proxy group grid UI.
