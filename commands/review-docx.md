---
name: review-docx
description: Upload a DOCX and list semantic paragraph anchors for review
---

# Review a Word document

1. Ask the user for the `.docx` path (or use the file they attached).
2. Call `upload_docx` with `filename` and `content_base64`.
3. Call `get_docx_content` on the returned document id.
4. Summarize clauses/paragraphs with their anchors (`wt:N`) so the user can pick what to change.
5. Remind them the document is ephemeral (~1 hour).
