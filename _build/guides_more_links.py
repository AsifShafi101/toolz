# Extra guide links shown on tool pages (in addition to GUIDE_LINKS in core.py). tool slug -> [(guide slug, title)]
_G = {
    "merge": ("how-to-merge-pdf-files", "How to merge PDF files on any device"),
    "heic": ("how-to-convert-heic-to-jpg", "How to convert iPhone HEIC photos to JPG"),
    "img": ("how-to-reduce-image-file-size", "How to reduce an image's file size"),
    "scan": ("how-to-scan-documents-to-pdf-with-your-phone", "How to scan documents to PDF with your phone"),
    "pay": ("how-is-take-home-pay-calculated-uk", "How UK take-home pay is calculated"),
    "pdfsize": ("how-to-reduce-pdf-size-for-email", "How to reduce a PDF's size for email"),
    "vatinv": ("how-to-create-a-vat-invoice", "How to create a VAT invoice in the UK"),
    "vat": ("how-to-calculate-vat", "How to calculate VAT at 20%"),
    "rate": ("how-to-calculate-freelance-hourly-rate", "How to work out your freelance hourly rate"),
}
GUIDE_MORE = {}
for _slugs, _keys in [
    (["merge-pdf", "split-pdf", "reorder-pdf-pages", "delete-pdf-pages", "extract-pdf-pages", "unlock-pdf"], ["merge"]),
    (["rotate-pdf"], ["merge", "scan"]),
    (["compress-pdf"], ["scan"]),
    (["heic-to-jpg", "heic-to-png"], ["heic", "img"]),
    (["image-compressor", "image-resizer", "image-converter", "png-to-jpg", "jpg-to-png", "webp-to-jpg", "jpg-to-webp", "png-to-webp", "social-media-image-resizer", "photo-metadata-remover"], ["img"]),
    (["jpg-to-pdf", "image-to-pdf", "png-to-pdf", "image-cropper", "ocr-pdf", "sign-pdf", "pdf-to-text", "image-to-text"], ["scan"]),
    (["take-home-pay-calculator", "salary-after-tax", "monthly-salary-after-tax", "national-insurance-calculator", "net-to-gross-salary-calculator", "pay-rise-calculator", "salary-sacrifice-calculator", "student-loan-repayment-calculator", "100k-tax-trap-calculator", "pro-rata-salary-calculator", "hourly-wage"], ["pay"]),
    (["quote-generator", "profit-margin-calculator"], ["vatinv", "vat"]),
    (["self-employed-tax-calculator"], ["rate", "vatinv"]),
]:
    for _s in _slugs:
        GUIDE_MORE.setdefault(_s, [])
        for _k in _keys:
            if _G[_k] not in GUIDE_MORE[_s]:
                GUIDE_MORE[_s].append(_G[_k])
