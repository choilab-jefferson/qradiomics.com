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
- [ ] **Remaining Long Post Descriptions:** Optionally trim remaining 2026 secondary/detail posts (>165 chars) as they are edited.

---

## 2. Keyword & Topic Architecture (On-Page SEO)

Shift positioning away from legacy "PyRadiomics wrapper" framing to the current CHOI Lab four-layer stack and clinical AI differentiators:

| Pillar | Canonical Entry | Target Keywords |
| --- | --- | --- |
| **QRadiomics (`v0.9.9`)** | `/qradiomics/` | `pure-Python IBSI-1 radiomics`, `IBSI-SUV v3.1 PET radiomics`, `reproducible radiomics CLI`, `zero-C++ radiomics`, `cMCF spiculation`, `Nextflow radiomics pipeline`, `TCIA DICOM radiomics` |
| **Multi-Agent Stack** | `/nexus-lite/`, `/loom/` | `file-bus multi-agent Python`, `sandboxed CLI agent Go`, `PHI-safe local LLM agent`, `reproducible agentic medical imaging` |
| **Education** | `/posts/2026-08-04-introducing-medimage/` | `medical image analysis Colab course`, `quantitative imaging tutorial`, `hands-on radiomics course` |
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
- [ ] **Automated Reporting:** Query GA4 Data API / `analytics-mcp` (paired with `google-analytics-data-api-basics` and `google-analytics-admin-api-basics` skills) for monthly reviews of top landing pages, referral sources, and install/Colab conversion events.

### B. Google Search Console
- [ ] Confirm domain/URL-prefix verification for `https://qradiomics.com/` and verify `https://qradiomics.com/sitemap.xml` processing without errors.
- [ ] Track quarterly query impressions, average position, and CTR for core queries (`qradiomics`, `IBSI radiomics`, `radiomics CLI`, `nexus-lite`, `medimage`, `TRACER radiation oncology`).
- [ ] Inspect crawl/index status whenever major tool releases or conference abstract posts (AAPM, ASTRO) are published.

---

## 5. Off-Page Authority & Distribution

- **Package & Repo Metadata:** Ensure `qradiomics` and `nexus-lite` PyPI pages and all `choilab-jefferson/*` GitHub repo descriptions/homepages link back to canonical `https://qradiomics.com/` landing pages with matching keywords.
- **Academic Identity Graph:** Maintain bidirectional links between `/profile/`, `/about/`, Google Scholar, ORCID, ResearchGate, Web of Science, and Jefferson institutional pages (`sameAs` in JSON-LD).
- **Reproducible Benchmarks & Community:** Cross-link Colab notebooks (`Lung1`, `medimage`, `nexus-lite` demos), IBSI/TCIA community resources, and *IJROBP*/AAPM/ASTRO publication pages back to the corresponding validation posts on `qradiomics.com`.
