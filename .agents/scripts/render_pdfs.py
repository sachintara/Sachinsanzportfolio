import fitz
import os

def render_pdf(pdf_path, out_dir, zoom=2.0):
    doc = fitz.open(pdf_path)
    print(f"{pdf_path}: {doc.page_count} pages, dims: {doc[0].rect}")
    os.makedirs(out_dir, exist_ok=True)
    for i in range(doc.page_count):
        page = doc[i]
        mat = fitz.Matrix(zoom, zoom)
        pix = page.get_pixmap(matrix=mat)
        out_path = os.path.join(out_dir, f"page_{i+1:02d}.png")
        pix.save(out_path)
        print(f"  Saved page {i+1} → {out_path}")
    doc.close()

render_pdf(
    "attached_assets/Superops_Discovery_designs_compressed_1786525135162.pdf",
    ".agents/outputs/discovery"
)
render_pdf(
    "attached_assets/Superops_Final_designs_compressed_1786525135164.pdf",
    ".agents/outputs/final"
)
print("Done.")
