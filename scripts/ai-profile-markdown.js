const {readFileSync} = require('node:fs');
const {join} = require('node:path');

// Keep the published reference as the single source for all downloads.
// Split only at section headings, never at comments in INI examples.
function sections(markdown, level) {
  const result = new Map();
  let heading = '';
  let inCode = false;
  for (const line of markdown.split('\n')) {
    if (line.startsWith('```')) inCode = !inCode;
    if (!inCode && line.startsWith(`${level} `)) {
      heading = line.slice(level.length + 1);
      if (result.has(heading)) throw new Error(`Duplicate AI reference heading: ${heading}`);
    }
    if (!result.has(heading)) result.set(heading, []);
    result.get(heading).push(line);
  }
  return result;
}

function downloads(guide, reference) {
  const files = {index: guide, reference, full: `${guide}\n${reference}`};
  const topics = sections(reference.replace(/^Canonical docs?: .+$/gm, ''), '##');
  topics.delete(''); // Title and introduction.
  function take(map, title) {
    if (!map.has(title)) throw new Error(`Missing AI reference heading: ${title}`);
    const text = map.get(title).join('\n').trim();
    map.delete(title);
    return text;
  }

  const proxy = sections(take(topics, '[Proxy]'), '###');
  const common = ['', 'Common Parameters', 'direct / reject'].map(key => take(proxy, key));
  const protocols = {
    http: ['http / https / socks5 / socks5-tls', 'h2-connect'],
    'ss-snell': ['shadowsocks (ss, custom)', 'snell'],
    'vmess-trojan': ['vmess', 'trojan', 'anytls'],
    vless: ['vless'],
    quic: ['hysteria2', 'tuic-v5'],
    wireguard: ['wireguard'],
  };
  const categories = {
    resources: ['File Structure', 'Remote profile includes'],
    dns: ['[General]', '[Host]'],
    groups: ['[Proxy Group]'],
    rules: ['[Rule]'],
    panel: ['[Panel]'],
    links: ['Share Links'],
  };
  const intro = '# Surfboard Profile Syntax\n\nUse with the [generation guide](./index.md).\n\n';
  for (const [name, keys] of Object.entries(protocols)) {
    files[name] = intro + [...common, ...keys.map(key => take(proxy, key))].join('\n\n');
  }
  for (const [name, keys] of Object.entries(categories)) {
    files[name] = intro + keys.map(key => take(topics, key)).join('\n\n')
      .replaceAll('](#remote-profile-includes)', '](./resources.md#remote-profile-includes)');
  }
  const unused = [...topics.keys(), ...proxy.keys()];
  if (unused.length) throw new Error(`Assign AI reference sections to a download: ${unused.join(', ')}`);
  return files;
}

// Emit assets in the client build for each locale, including the dev server.
module.exports = function aiProfileMarkdown({siteDir}) {
  const name = 'ai-profile-markdown';
  function apply(compiler) {
    compiler.hooks.thisCompilation.tap(name, compilation => {
      compilation.hooks.processAssets.tap(name, () => {
        function read(file) {
          const path = join(siteDir, 'docs/ai-profile-guide', file);
          compilation.fileDependencies.add(path);
          return readFileSync(path, 'utf8')
            .replaceAll('\r\n', '\n')
            .replace(/^---\n[\s\S]*?\n---\n+/, '')
            .replaceAll('pathname:///ai-profile/', './');
        }
        const files = downloads(read('index.md'), read('reference.md'));
        for (const [key, text] of Object.entries(files)) {
          compilation.emitAsset(`ai-profile/${key}.md`, new compiler.webpack.sources.RawSource(text));
        }
      });
    });
  }
  return {
    name,
    configureWebpack: (_, isServer) => isServer ? {} : {plugins: [{apply}]},
  };
};
