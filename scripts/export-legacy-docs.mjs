// Static exports have no redirect handler. Keep old URLs outside the navigation and search index.
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../out/', import.meta.url));
const routes = JSON.parse(await readFile(new URL('legacy-docs.json', import.meta.url), 'utf8'));
const pages = new Map();
const slug = /^[a-z0-9][a-z0-9.-]*(?:\/[a-z0-9][a-z0-9.-]*)*(?:#[a-z0-9-]+)?$/;

for (const [from, to] of Object.entries(routes)) {
  for (const name of [from, to]) {
    if (!slug.test(name)) {
      throw new Error('Invalid documentation route ' + name);
    }
  }
  const [page, anchor] = from.split('#');
  if (!pages.has(page)) pages.set(page, new Map());
  pages.get(page).set(anchor ? '#' + anchor : '', to);
}

for (const [base, lang, label] of [
  ['/docs/', 'zh-CN', '查看新版文档'],
  ['/en/docs/', 'en', 'Open the updated manual'],
]) {
  for (const [page, aliases] of pages) {
    if (!aliases.has('')) throw new Error('Missing default destination for ' + page);
    const destinations = {};
    for (const [fragment, to] of aliases) {
      const [target, section] = to.split('#');
      const path = base + (target === 'index' ? '' : target + '/');
      if (pages.has(target) || !(await stat(join(out, path, 'index.html'))).isFile()) {
        throw new Error('Expected a real documentation page at ' + path);
      }
      destinations[fragment] = path + (section ? '#' + section : '');
    }

    const fallback = destinations[''];
    const file = join(out, base, page, 'index.html');
    const html = `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<title>${label}</title>
<link rel="canonical" href="${fallback}">
<script>
const destinations = ${JSON.stringify(destinations)};
const target = new URL(destinations[location.hash] || destinations[''], location.origin);
target.search = location.search;
if (!target.hash) target.hash = location.hash;
location.replace(target.href);
</script>
<noscript><meta http-equiv="refresh" content="0;url=${fallback}"></noscript>
</head>
<body><a href="${fallback}">${label}</a></body>
</html>
`;
    await mkdir(dirname(file), { recursive: true });
    // Fail if a chapter takes back a legacy URL. Never replace the real page.
    await writeFile(file, html, { flag: 'wx' });
  }
}
console.log(`Exported ${pages.size} legacy documentation routes per locale`);
