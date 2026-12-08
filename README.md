# Yến Nhi — Data Portfolio

Personal data portfolio of **Bùi Yến Nhi** (*Data Analyst | Data Science*), built as a clean, minimalist, responsive static website with instant **English / Vietnamese (EN / VI)** language switching and hosted on GitHub Pages.

- **Live URL:** https://frenyaa.github.io/yen-nhi-portfolio/
- **Repository:** https://github.com/Frenyaa/yen-nhi-portfolio

---

## Pages & Content

### 1. Main Portfolio (`index.html`)
- **Home:** Role overview (`Data Analyst | Data Science`), Education (`Bachelor of Data Science · UTH, 2023–2027`), and key highlights.
- **About:** Background, education, and certificates (**Gemini Certified Student**, **5-Day AI Agents Course with Google**, and **Google Career Certificates on Coursera**).
- **Experience:**
  - **Vidimi** — *Data Analyst Intern* (`Sep 2026 – Dec 2026`)
  - **RIVF 2025 (IEEE)** — *Data Analysis Research Assistant* (4th Co-Author)
  - **UTH Data Science Project** — *4,624-sample Data Science Q&A Dataset & Qwen2.5 Evaluation*
  - **HKDN Group 4** — *Adaptive Model Updating in Automated Data Pipelines* (`2026 – 2027`)
- **Projects:**
  - **Featured Case Study:** Vidimi — Product Data Classification ([`vidimi.html`](vidimi.html))
  - **Research Case Study:** IEEE RIVF 2025 — Developing a RAG-Based LLaMA Chatbot for Restaurant Customer Service ([`rivf25.html`](rivf25.html))
  - **Data Science Coursework:** UTH Data Science Q&A Dataset & Qwen2.5 Evaluation
  - **MLOps / Data Engineering:** [Adaptive Model Updating in Automated Data Pipelines](https://github.com/Nhom-4-HKDN-2026-2027/Nhom4-HKDN_2026-2027)
  - **Full-Stack Web & CMS:** [Studio — Minimalist Interior Design Portfolio & CMS](https://github.com/Frenyaa/Studio)
- **Skills:** Data Analysis & Reporting (`SQL`, `Python`, `Excel`, `Power BI`), Data Quality & Classification, NLP & RAG Evaluation (`PhoBERT`, `ROUGE`, `BERTScore`, `RAGAS`), and Data Pipelines (`Git`, `Docker Compose`, `pytest`, `dbt`, `MLflow`, `FastAPI`).
- **Contact:** Email (with one-click copy), Phone, LinkedIn, and GitHub.

### 2. Dedicated Case Study Pages
- **`vidimi.html`** — Deep dive into the Vidimi internship workflow (**Data Preprocessing**, **Data Labeling & Label ID Validation**, **Classification**, and team exploration of **PhoBERT / ML**), with explicit scope boundaries.
- **`rivf25.html`** — Overview of the published **2025 IEEE RIVF** paper, 8,601-sample Vietnamese Q&A dataset curation pipeline, hybrid **Qdrant + BM25** retrieval setup, and reported **ROUGE / BERTScore / RAGAS** benchmarks.

---

## Project Structure

```text
yen-nhi-portfolio/
├── index.html             # Main portfolio (Home, About, Experience, Projects, Skills, Contact)
├── vidimi.html            # Vidimi internship case study
├── rivf25.html            # IEEE RIVF 2025 research case study
├── assets/
│   ├── css/
│   │   └── styles.css     # Minimalist responsive stylesheet (desktop & mobile)
│   └── js/
│       └── main.js        # EN/VI toggle (persisted), mobile drawer, active nav, email copy
├── .nojekyll               # Disables Jekyll processing on GitHub Pages
└── README.md
```

---

## Local Preview

```bash
git clone https://github.com/Frenyaa/yen-nhi-portfolio.git
cd yen-nhi-portfolio
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

---

## Deployment (GitHub Pages)

1. Push changes to the `main` branch:
   ```bash
   git add .
   git commit -m "update portfolio"
   git push origin main
   ```
2. In GitHub, open **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
3. GitHub Pages automatically builds and serves the site at `https://frenyaa.github.io/yen-nhi-portfolio/`.
