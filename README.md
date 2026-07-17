# docx.sh — Cursor plugin

Word document engine for AI agents. This plugin is a **thin connector**: MCP config + skills/commands that point Cursor at the hosted [docx.sh](https://docx.sh?utm_source=cursor-directory&utm_campaign=plugin) API.

The document engine, billing, and infrastructure stay on docx.sh. **A paid API token is required** — installing the plugin alone does not grant free conversions.

## What you get

| Component | Purpose |
|-----------|---------|
| MCP server `docxtohtml` | Remote tools at `https://docx.sh/mcp` |
| Skill `docx-workflow` | How agents should upload, inspect anchors, and edit |
| Rule (`.docx` globs) | Prefer MCP tools when Word files are in scope |
| Commands | Review, replace clause, export |

### MCP tools

`upload_docx` · `convert_docx` · `modify_docx` · `get_docx_content` · `list_documents` · `get_document` · `get_html` · `delete_document`

Typical flow: `upload_docx` → `get_docx_content` → `modify_docx` → download via `get_document`.

## Requirements

1. Create an account at [docx.sh](https://docx.sh?utm_source=cursor-directory&utm_campaign=plugin-signup)
2. Copy your token from [Agents setup](https://docx.sh/setup?utm_source=cursor-directory&utm_campaign=plugin-setup) (Account → Credentials)
3. Export the token in your environment (Cursor expands `${DOCXTOHTML_API_TOKEN}`):

```bash
export DOCXTOHTML_API_TOKEN=dxht_your_token
```

Never commit the raw token. Treat it like a password.

## Install

### From cursor.directory

Install **docx.sh** from [cursor.directory](https://cursor.directory), then set `DOCXTOHTML_API_TOKEN` and reload MCP / the window.

### Local (development)

```bash
cp -R . ~/.cursor/plugins/local/docx-sh
# restart Cursor / reload window
```

### Manual MCP only

Merge [`mcp.json`](mcp.json) into your project `.cursor/mcp.json`, set the token, reload.

## Try it

Ask Cursor something like:

> Upload `contract.docx`, list paragraph anchors, replace the confidentiality clause with the text I provide, then give me the modified file.

## Pricing & privacy

- API usage is metered under your docx.sh plan — see [docx.sh](https://docx.sh?utm_source=cursor-directory&utm_campaign=plugin-pricing)
- Uploaded files are ephemeral (~1 hour)
- This repository licenses only the connector (MIT). The SaaS engine is not open source.

## Support

- Setup: [docx.sh/setup](https://docx.sh/setup?utm_source=cursor-directory&utm_campaign=plugin)
- Homepage: [docx.sh](https://docx.sh?utm_source=cursor-directory&utm_campaign=plugin)
