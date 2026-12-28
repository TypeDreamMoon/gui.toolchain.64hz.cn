# gui.toolchain.64hz.cn — the DreamGUI documentation site

中英文手册和翻译流程都在 [DreamGUI 插件仓库](https://github.com/TypeDreamMoon/DreamGUI) 维护。本站同步已合并的文档并部署，详见 [DOCS_SYNC.md](DOCS_SYNC.md)。
首页版本号取自英文更新日志里第一个正式版标题。版本对应的发行说明尚未同步到当前语言时，链接指向该语言的更新日志。

The manual for [DreamGUI](https://github.com/TypeDreamMoon/DreamGUI): a 3D UI system for Unreal Engine 5.8.
Chinese is the default locale, English lives under `/en`.

The homepage reads the first stable version heading from the English changelog. Each locale links to its own
release notes when available and to its changelog while the translation is pending. Keep the version heading
in the form `## major.minor.patch` and put the newest public release first.

Built on the same stack as its sister sites [shader.toolchain.64hz.cn](https://shader.toolchain.64hz.cn)
(DreamShader) and [fx.toolchain.64hz.cn](https://fx.toolchain.64hz.cn) (DreamFX): Next.js + fumadocs, a
static export, and rsync over SSH for CI deployment.

## Running it

```bash
npm install
npm run dev          # http://localhost:3000
npm run typecheck    # fumadocs-mdx codegen + tsc --noEmit
npm run build        # static export into out/
npm run preview      # serve out/
```

## Deploying

GitHub Actions uses incremental rsync deployment; see [DEPLOYMENT.md](DEPLOYMENT.md).
The commands below retain the existing local SFTP uploader:

```bash
cp .env.example .env       # fill in SFTP_PASSWORD or SFTP_KEY_PATH
npm run deploy:sftp        # build, then upload out/ to the web root
```

`upload.js` cleans the remote directory before uploading and preserves `.user.ini`, `.htaccess` and
`.well-known` — deleting the last one mid-renewal would break certificate issuance. It refuses any
remote directory outside `/www/wwwroot/`, and defaults to `/www/wwwroot/gui.toolchain.64hz.cn`.

### GitHub Actions

`.github/workflows/deploy.yml` runs `npm ci → typecheck → build → check-links` on every push and pull
request, and syncs `out/` over SSH on a push to `main`/`master` (or a manual **Run workflow**).
Pull requests build and check but never deploy. Publishing branches share a concurrency group,
and an active deployment finishes before the next one starts. Select **dry_run** in a manual run
to compare without changing server files.

Repository secrets (Settings ▸ Secrets and variables ▸ Actions):

| Secret | Required | Value for this site |
| --- | --- | --- |
| `SFTP_PASSWORD` | **one of these two** | the SSH password |
| `SFTP_PRIVATE_KEY` | **one of these two** | the private key, whole PEM including the header/footer lines |
| `SFTP_PASSPHRASE` | only with an encrypted key | the key's passphrase |
| `SFTP_HOST` | recommended | `8.153.161.157` |
| `SFTP_PORT` | optional | `22` |
| `SFTP_USER` | recommended | `root` |
| `SFTP_REMOTE_DIR` | recommended | `/www/wwwroot/gui.toolchain.64hz.cn` |
| `SFTP_KNOWN_HOSTS` | only for a different host/port or host-key rotation | verified known-hosts entries; see [DEPLOYMENT.md](DEPLOYMENT.md) |

## Layout

| | |
| --- | --- |
| `content/docs/` | the manual. `page.md[x]` is Chinese, `page.en.md[x]` is English, `meta.json` orders a section |
| `content/docs/reference/` | **generated** — the class reference, see below |
| `content/docs/diagnostics/` | **generated** — the `DUInnnn` pages, see below |
| `app/` | routes: `/` and `/docs` (zh), `/[lang]` and `/[lang]/docs` (en), plus the static search index |
| `app/_home/` | the homepage deck — one band per screen, with all copy in `copy.tsx`; the hero art is `ui-stage.tsx`, markup and CSS only |
| `app/styles/` | `tokens.css` (the only place a colour is declared), `base.css`, `docs.css`, `home.css` |
| `components/mdx/` | the site's own MDX components, registered globally in `mdx-components.tsx` |
| `lib/dui.tmLanguage.json` | the `.dui` grammar, copied from the VS Code extension (`dreamgui-language-support/syntaxes`), so a ```` ```dui ```` fence is coloured as the editor colours it |
| `scripts/` | the reference and diagnostics syncs, and the link checker |

### MDX components

Registered globally, so content never writes an import:

| | |
| --- | --- |
| `<Dui sev msg raised />` | one diagnostic's generated half — severity pill, meaning, code name |
| `<Sev s="error">` | inline severity pill |
| `<Since v ue />` | version pill |
| `<Synopsis>` | a grammar synopsis |
| `<Wide>` | scroll container for a table wider than the column |
| `<Diag>` / `<D>` | compact diagnostics table |
| `<Deprecated since use>` | deprecation banner |

Plus the fumadocs set: `Callout`, `Card(s)`, `Tab(s)`, `Step(s)`, `Accordion(s)`, `File`/`Folder`.

### Links

Chinese pages live under `/docs/` and English pages under `/en/docs/`. When moving a page, add its old slug and
destination to `scripts/legacy-docs.json`. Use `index` for the manual root. Add entries with a fragment for renamed
sections alongside the default page entry. Keep each destination on a current page to avoid chains.

`npm run build` adds static redirect pages for both locales after the Next.js export. The redirects preserve
query strings and use a same-language fallback link when JavaScript is unavailable. The link check verifies
these entries and their destination anchors, including routes only linked by older releases.

## Updating documentation

Use the unified pipeline in [DOCS_SYNC.md](DOCS_SYNC.md). English references and diagnostics come from plugin documents; Chinese lives in the plugin’s `Docs/zh-CN/` and is published after its translation PR is merged in the plugin repository. Keep website-only additions after `<!-- docs-sync:notes -->`. The older reference/diagnostics scripts are historical and must not overwrite the reviewed pages.

## Checking links

```bash
npm run build
python scripts/check-links.py
```

It validates every `/docs` and `/en/docs` link and `#anchor` against the export, and exits non-zero on
a miss.
