---
name: PDF processing
description: How to render PDF pages as images in this workspace without installing anything
---

pymupdf (imported as `fitz`) is already installed at version 1.25.2. Run it directly with `python3` — no `pip install`, no venv needed.

**Why:** The workspace has it pre-baked; attempting `pip install` fails with "externally managed environment" errors.

**How to apply:** Any time PDF visual processing is needed, skip the install step and go straight to writing the Python script.

```python
import fitz
doc = fitz.open("path/to/file.pdf")
page = doc[0]
pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))  # zoom=2 for viewing
pix.save("output.png")
```
