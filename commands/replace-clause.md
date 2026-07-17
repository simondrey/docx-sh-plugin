---
name: replace-clause
description: Replace text in a DOCX using docx.sh modify_docx operations
---

# Replace a clause in a Word document

1. Ensure the document is uploaded (`upload_docx`) or ask for an existing document id.
2. Call `get_docx_content` and identify the target by anchor or exact `from` string.
3. Call `modify_docx` with `output_format: "docx"` and a small `replace` (or `replace_block_html`) operation.
4. Confirm the new document id and offer to download via `get_document`.
5. Do not invent wording — use the user's replacement text or ask for it.
