# Publish to Cursor Marketplace

This repository is the **public connector** only (MIT). The docx.sh engine stays private; API calls require a paid token from [docx.sh/setup](https://docx.sh/setup).

## Prerequisites

- Public GitHub repository (this repo: https://github.com/simondrey/docx-sh-plugin)
- `.cursor-plugin/plugin.json` with valid manifest and `variables` schema for `DOCXTOHTML_API_TOKEN`
- `mcp.json` uses `${DOCXTOHTML_API_TOKEN}` only (no committed secrets)
- Logo at `assets/logo.svg`, referenced by relative path in the manifest
- `README.md` documents marketplace install and token setup

## Submit

1. Go to [cursor.com/marketplace/publish](https://cursor.com/marketplace/publish)
2. Submit the repository URL: `https://github.com/simondrey/docx-sh-plugin`
3. Wait for Cursor team review (marketplace is curated)

### Official checklist

From [Cursor plugin docs](https://cursor.com/docs/reference/plugins.md#submission-checklist):

- [ ] Valid `.cursor-plugin/plugin.json` manifest
- [ ] `name` is unique, lowercase, kebab-case (`docx-sh`)
- [ ] `description` clearly explains the plugin's purpose
- [ ] All components have valid files and frontmatter (skills, rules, commands)
- [ ] Logo committed and referenced by relative path
- [ ] `README.md` documents usage and configuration
- [ ] Every `${VAR}` in `mcp.json` is declared in manifest `variables`
- [ ] All manifest paths are relative and valid (no `..`, no absolute paths)
- [ ] Plugin tested locally before submission

## Local smoke test

```bash
cp -R . ~/.cursor/plugins/local/docx-sh
export DOCXTOHTML_API_TOKEN=dxht_your_token
# reload Cursor, then ask the agent to upload a .docx
```

Or install via Marketplace / Plugins UI and paste the token when prompted.

## Optional: cursor.directory

After marketplace listing, you can also submit to [cursor.directory/plugins/new](https://cursor.directory/plugins/new) with the same GitHub URL for additional discovery.

## Monorepo sync (maintainers)

If this repo is mirrored from a product monorepo:

```bash
# From the product monorepo root, with your personal `gh` login:
./plugins/docx-sh/scripts/publish-public-repo.sh simondrey/docx-sh-plugin
```
