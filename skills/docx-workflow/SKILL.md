---
name: docx-workflow
description: Edit Word (.docx) files through the docx.sh MCP server (docxtohtml). Use when uploading, previewing, inspecting anchors, or modifying DOCX documents.
---

# Word document agent (docx.sh)

When the user asks to work with `.docx` files, use the **docxtohtml** MCP server connected to [docx.sh](https://docx.sh).

## Prerequisites

- A valid API token from [docx.sh/setup](https://docx.sh/setup?utm_source=cursor-marketplace&utm_campaign=plugin-skill) (Account → Credentials; tokens look like `dxht_...`)
- Token configured via the docx.sh plugin (**Plugins** → **Configure**) or `DOCXTOHTML_API_TOKEN` in the environment — never hardcode or print the token

## Workflow

1. Always `upload_docx` first (`filename` + `content_base64`); keep the returned `id`.
2. Before any edit, call `get_docx_content` and reason about anchors (`wt:0`, `wt:1`, …).
3. Prefer `modify_docx` with small, explicit operations (`replace`, `delete_paragraph`, `replace_block_html`). It returns a **new** document id.
4. Optionally `convert_docx` for an HTML preview.
5. Download the result via `get_document` promptly.

## Rules

- Do not invent paragraph text — ground edits in anchors or exact `from` strings.
- Files are ephemeral (about 1 hour). Tell the user to download promptly.
- Never print the full API token.
- Business judgment stays in prompts; the document engine handles Word structure.
