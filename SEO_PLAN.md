# SEO & GEO Strategy for qradiomics.com

Last updated: 2026-12-01

## 0. Current Baseline (Verified 2026-12-01)

- **Platform:** Hugo (`0.150.0`) + PaperMod, deployed via GitHub Pages behind Cloudflare (`https://qradiomics.com/`).
- **Analytics:** GA4 (`G-733B4FBTFG`) configured in `hugo.yaml`.
- **Crawl & Discovery:**
  - `https://qradiomics.com/sitemap.xml` (200 OK)
  - `https://qradiomics.com/robots.txt` (200 OK; Cloudflare Managed `Content-Signal: search=yes,ai-train=no,use=reference` + `Sitemap:` directive)
  - `https://qradiomics.com/llms.txt` (200 OK; Hugo `LLMS` output format)
  - `robotsNoIndex: true` on `/tags/` and `/search/`.
- **Content Hygiene:** 97 non-draft pages; **0** missing `description` fields; **0** images missing `alt` attributes.
- **Structured Data (`layouts/partials/extend_head.html`):** `WebSite` (home), `ResearchOrganization` (`/about/`), `Person` (`/profile/`), `SoftwareApplication` (`/qradiomics/`, `v0.9.9`), plus PaperMod's built-in `BlogPosting`.

---

## 1. Immediate Technical SEO Fixes (P0)

- [x] **Fix 404 Logo URL in `ResearchOrganization` JSON-LD:** Replaced broken `https://qradiomics.com/images/logo.png` (HTTP 404) with `https://qradiomics.com/qualia-logo-square.png` in `layouts/partials/extend_head.html`.
- [x] **Eliminate Hardcoded Software Version in JSON-LD:** `SoftwareApplication` JSON-LD now reads `.Params.project.version`, `.Params.project.name`, repository URL, and download URL dynamically from front matter.
- [x] **Expand Structured Data Across the 4-Layer Ecosystem:** Enabled `SoftwareApplication` JSON-LD for `qradiomics`, `nexus-lite`, and `loom`, plus `Course` JSON-LD for `medimage`.
- [x] **Clean Flagship & Raw-URL Meta Descriptions:** Trimmed primary landing pages (`/about/`, `/profile/`, `/qradiomics/`, `/ecosystem/`, `/nexus-lite/`, `/loom/`, `medimage`) to 140–160 chars and replaced all 7 raw-URL legacy descriptions and cryptic short snippets.
- [x] **Remaining Long Post Descriptions:** Trimmed all 12 remaining >165-char 2026 detail pages, 2026 posts, and `open-source-projects` to 130–155 chars.

---

## 2. Keyword & Topic Architecture (On-Page SEO)

Shift positioning away from legacy "PyRadiomics wrapper" framing to the current CHOI Lab four-layer stack and clinical AI differentiators:

| Pillar | Canonical Entry | Target Keywords |
| --- | --- | --- |
| **QRadiomics (`v0.9.9`)** | `/qradiomics/` | `pure-Python IBSI-1 radiomics`, `IBSI-SUV v3.1 PET radiomics`, `reproducible radiomics CLI`, `zero-C++ radiomics`, `cMCF spiculation`, `Nextflow radiomics pipeline`, `TCIA DICOM radiomics` |
| **Multi-Agent Stack** | `/nexus-lite/`, `/loom/` | `file-bus multi-agent Python`, `sandboxed CLI agent Go`, `PHI-safe local LLM agent`, `reproducible agentic medical imaging` |
| **Education** | `/medimage/` | `medical image analysis Colab course`, `quantitative imaging tutorial`, `hands-on radiomics course` |
| **Clinical AI & E-E-A-T** | `/ecosystem/`, `/about/`, `/profile/` | `TRACER LLM cardiac event extraction`, `longitudinal CBCT delta-radiomics`, `cardiac PET cardiotoxicity`, `interpretable lung cancer radiomics`, `CHOI Lab Thomas Jefferson University` |

- **Internal Linking Hub-and-Spoke:** Keep `/ecosystem/` and `/qradiomics/` as the primary hubs linking out to the 2026 detail/validation posts (and ensure every detail post links back to its hub with descriptive anchor text).
- **Canonical Alias Discipline:** Preserve existing short aliases (`/ecosystem/`, `/nexus-lite/`, `/loom/`, `/portfolio/qradiomics/`) without introducing redirect chains.

---

## 3. GEO (Generative Engine Optimization) & `llms.txt`

- [x] **Curate `llms.txt`:** Added `layouts/llms.txt` override with lab summary, canonical 4-layer tool links + install commands (driven from `hugo.yaml`), and per-page descriptions.
- [ ] **Crawler Policy Review:** Periodically review Cloudflare Managed `robots.txt` (`Content-Signal: search=yes,ai-train=no,use=reference`) to confirm search/grounding bots can index key documentation while respecting the lab's AI training preference.
- **Citation-Ready Evidence Blocks:** Keep reproducible benchmark tables (IBSI-1 270/270 phantom parity, IBSI-SUV v3.1, 8-protocol reproduction, `TRACER` timing/accuracy, `loom` runtime tables) in clean semantic Markdown tables with clear units and cohort definitions.

---

## 4. Measurement & Analytics Loop (GA4 + Search Console)

### A. Google Analytics 4 (`G-733B4FBTFG`)
- [x] **Custom Event Tracking (`assets/js/qualia.js`):** Instrumented progressive `gtag` events for install-command copy clicks (`copy_install`) and outbound clicks (`outbound_click`) to PyPI, GitHub, Google Colab, and journal DOIs.
- [x] **Automated Reporting Baseline (2026-12-01):** Connected GA4 Data API (`properties/539490293`) + Search Console API (`sc-domain:qradiomics.com`) for 90-day baseline audit (key finding: `chatgpt.com` is already the #3 non-direct referral; `/qradiomics/` had highest impressions [326] with 0.6% CTR).

### B. Google Search Console
- [x] Verified `sc-domain:qradiomics.com` and updated `https://qradiomics.com/sitemap.xml` (2026-12-01).
- [x] Optimized high-impression, low-CTR snippets (`/`, `/cad/`, `/qradiomics/`, `spiculation`, `2023-02-10` CBCT, `2017-08-01` lung ADC, `ASTRO 2026 BoP`, `TRACER`, `AAPM 2026`, `Gemini Gem`).
- [ ] Track quarterly query impressions, average position, and CTR for core queries (`qradiomics`, `IBSI radiomics`, `radiomics CLI`, `loom cli`, `spiculation`, `medimage`, `TRACER radiation oncology`).
- [ ] Inspect crawl/index status whenever major tool releases or conference abstract posts (AAPM, ASTRO) are published.

---

## 5. Off-Page Authority & Distribution

- [x] **Package & Repo Metadata:** Set GitHub About Website URL, topics, `CITATION.cff`, and descriptions on `choilab-jefferson/qradiomics` (`https://qradiomics.com/qradiomics/`), `nexus.lite` (`https://qradiomics.com/nexus-lite/`), `nexus.loom` (`https://qradiomics.com/loom/`), `medimage` (`https://qradiomics.com/medimage/`, Zenodo DOI `10.5281/zenodo.24732586`), and `CIR` to lift GitHub referrals (13 sessions / 90d baseline).
- **Academic Identity Graph:** Maintain bidirectional links between `/profile/`, `/about/`, `/people/`, Google Scholar, ORCID, ResearchGate, Web of Science, and Jefferson institutional pages (`sameAs` in JSON-LD).
- **Reproducible Benchmarks & Community:** Cross-link Colab notebooks (`Lung1`, `medimage`, `nexus-lite` demos), IBSI/TCIA community resources, and *IJROBP*/AAPM/ASTRO publication pages back to the corresponding validation posts on `qradiomics.com`.
