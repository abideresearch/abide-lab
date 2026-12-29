# Abide Lab — Seminary Citation & Biblical Language Utilities

[![CI](https://github.com/abideresearch/abide-lab/actions/workflows/ci.yml/badge.svg)](https://github.com/abideresearch/abide-lab/actions/workflows/ci.yml)
[![License: Source-Available](https://img.shields.io/badge/License-Source--Available%20(Non--Commercial)-C9A458.svg)](LICENSE)
[![Live Tool](https://img.shields.io/badge/Live%20App-abidelab.ai.studio-0E1E38.svg)](https://abidelab.ai.studio)

**Zero-login, client-side browser utilities for seminary students, preaching pastors, and biblical scholars.**

> **Separate Google edition:** [abidelab.ai.studio](https://abidelab.ai.studio)  
> **Companion Explorer:** [abideresearch.pages.dev/explorer](https://abideresearch.pages.dev/explorer) (Interactive Romans 1 & Genesis 1–3)  
> **Core Python Engine:** [abideresearch/abide-workbench](https://github.com/abideresearch/abide-workbench)

---

## Included utilities

[Source review worksheet](review.html) runs without a server. The reviewer supplies the assessment. Local JSON imports always reopen as drafts. Never commit completed records or third-party content.

1. **Turabian 9th & SBL 2nd Edition Citation Generator**
   - Built specifically for theological scholarship: major commentary series (**NICNT, NICOT, BECNT, WBC, ZECNT, PNTC, NIGTC, TOTC, TNTC, NAC, ICC**), lexicons (**BDAG, HALOT**), and theological journals (**BibSac, JETS, WTJ**).
   - Generates First Full Note, Subsequent Short Note, Bibliography, SBL Note/Bib, plus a **Double-Spaced Footnote Batch Queue** and a **DTS Chinese Scripture Reference Formatter** (`Romans 1:4` → `罗马书一章4节`).
2. **Greek (MorphGNT) & Hebrew (OSHM) Morphology Decoder**
   - Instant English + Chinese grammatical parsing for tags like `V- -APPGSM-` (`ὁρισθέντος`) or `HC/Vqw3ms` (`וַיֹּאמֶר`).
   - Built-in exegetical guardrails referencing D. A. Carson (*Exegetical Fallacies*), Daniel Wallace (*GGBB*), and Waltke & O'Connor (*IBHS*).
3. **8-Point AI Exegesis Anti-Hallucination Pre-Flight Checklist**
   - Interactive verification checklist and ready-to-copy seminary audit prompt for Grok, Gemini, and GPT workflows.

---

## Run Unit Tests Locally (Zero Dependencies)

```bash
git clone https://github.com/abideresearch/abide-lab.git
cd abide-lab
node --test tests/test_abide_lab.mjs
```

---

## Licensing

Licensed under the [Abide Research Source-Available Non-Commercial License v1.0](LICENSE) — free for personal seminary study, teaching, and technical inspection; all commercial and hosted redistribution rights are reserved by Abide Research.

The GitHub Pages edition loads the same ES module as the tests. Serve this directory over HTTP. Examples illustrate formatting only. Verify publication data, passage references, and pagination separately.
