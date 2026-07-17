# Publish to cursor.directory

This folder is the **public connector** only (MIT). The docx.sh engine stays private; API calls require a paid token.

## Push a public GitHub repo

```bash
# From the product monorepo root, with your personal `gh` login:
./plugins/docx-sh/scripts/publish-public-repo.sh simondrey/docx-sh-plugin
```

Expected URL: https://github.com/simondrey/docx-sh-plugin

## Submit

1. https://cursor.directory/plugins/new
2. Sign in → paste `https://github.com/simondrey/docx-sh-plugin`
3. Confirm detected MCP / skills / rules / commands → Submit

## Local smoke

```bash
cp -R plugins/docx-sh ~/.cursor/plugins/local/docx-sh
export DOCXTOHTML_API_TOKEN=dxht_your_token
# reload Cursor, then ask the agent to upload a .docx
```
