// Run after `yarn build`: node --test scripts/verify-ai-profile.mjs
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import test from 'node:test';

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
const source = read('docs/ai-profile-guide/reference.md');

for (const locale of ['', 'zh-Hans/']) {
  const root = join('build', locale);
  const dir = join(root, 'ai-profile');
  const md = name => read(join(dir, name));

  test(`${locale}HTML and Markdown readers can reach the same topics`, () => {
    const html = read(join(root, 'docs/ai-profile-guide/index.html'));
    const guide = md('index.md');
    const base = guide.match(/https:\/\/getsurfboard\.com\/ai-profile\//)?.[0];
    assert.ok(base, 'An attached guide needs a public base URL for its relative downloads');
    for (const file of readdirSync(dir)) {
      assert.ok(html.includes(`href="/${locale}ai-profile/${file}"`), `Missing HTML link to ${file}`);
      assert.ok(guide.includes(`](./${file})`), `Missing Markdown link to ${file}`);
      const body = md(file);
      assert.doesNotMatch(body, /pathname:\/\/|sidebar_position:/);
      for (const [, target, id] of body.matchAll(/\]\(\.\/([\w-]+\.md)(?:#([\w-]+))?\)/g)) {
        assert.ok(read(join('build', new URL(target, base).pathname)) === md(target), `Unreachable: ${file} → ${target}`);
        const linked = md(target);
        if (id) assert.ok(linked.toLowerCase().includes(`## ${id.replaceAll('-', ' ')}`), `${file}: ${id}`);
      }
    }
  });

  test(`${locale}topic downloads preserve the reference tables and examples`, () => {
    const topics = readdirSync(dir).filter(file => !['index.md', 'reference.md', 'full.md'].includes(file));
    const parts = topics.map(md);
    const full = md('full.md');
    for (const block of source.matchAll(/```ini\n[\s\S]*?```|^\| .+ \|$/gm)) {
      const text = block[0];
      assert.ok(parts.some(part => part.replaceAll('./resources.md#', '#').includes(text)), `Missing from topics: ${text}`);
      assert.ok(full.includes(block[0]), `Missing from full download: ${text}`);
    }
    assert.ok(full.includes(md('index.md')) && full.includes(md('reference.md')));
  });

  test(`${locale}readers get required context without unrelated protocols`, () => {
    const dns = md('dns.md');
    assert.match(dns, /encrypted-dns-server/);
    assert.match(dns, /server:tls:\/\//);
    assert.doesNotMatch(dns, /xhttp-mode/);
    const protocols = {
      'http.md': ['socks5-tls', 'max-streams'],
      'ss-snell.md': ['2022-blake3-aes-256-gcm', 'unsafe-raw'],
      'vmess-trojan.md': ['vmess-aead', 'ws-headers', '### trojan', '### anytls'],
      'vless.md': ['xhttp-mode', 'reality-public-key'],
      'quic.md': ['gecko-password', '### tuic-v5'],
      'wireguard.md': ['allowed-ips', 'section-name'],
    };
    for (const [name, examples] of Object.entries(protocols)) {
      const content = md(name);
      for (const key of ['underlying-proxy', 'block-quic', 'skip-cert-verify', ...examples]) {
        assert.ok(content.includes(key), `${name}: ${key}`);
      }
      if (name !== 'vless.md') assert.doesNotMatch(content, /xhttp-mode/);
    }
  });
}
