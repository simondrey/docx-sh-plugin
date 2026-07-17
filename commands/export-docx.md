---
name: export-docx
description: Download the latest modified DOCX from docx.sh
---

# Export a modified Word document

1. Confirm the document id (prefer the latest id returned by `modify_docx`).
2. Call `get_document` to obtain authorized download metadata/paths.
3. Save the DOCX locally for the user and state the output path.
4. Note that hosted files expire (~1 hour).
