# Yến Nhi — Data Portfolio

Minimalist, bilingual (English / Vietnamese) personal data portfolio designed for free hosting on GitHub Pages.

- **Public URL target:** `https://frenyaa.github.io/yen-nhi-portfolio/`
- **Sections:** Home, About, Experience, Projects, Skills, Contact
- **Featured Case Study:** Vidimi — Product Data Classification (`vidimi.html`), highlighting Data Preprocessing, Data Labeling, Classification, and PhoBERT / ML exploration.

## Project Structure

```text
yen-nhi-portfolio/
├── index.html          # Main bilingual portfolio (Home, About, Experience, Projects, Skills, Contact)
├── vidimi.html         # Dedicated Vidimi case study page
├── assets/
│   ├── css/
│   │   └── styles.css  # Minimalist responsive stylesheet
│   └── js/
│       └── main.js     # EN/VI toggle (persisted), mobile drawer, active nav, email copy
├── .nojekyll           # Ensures GitHub Pages serves static files directly
└── README.md
```

## Local Preview

```bash
cd yen-nhi-portfolio
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy to GitHub Pages

1. Create a public repository named `yen-nhi-portfolio` under `https://github.com/Frenyaa`.
2. Push this folder to the `main` branch:

```bash
cd yen-nhi-portfolio
git init -b main
git add .
git commit -m "feat: initial bilingual data portfolio"
git remote add origin https://github.com/Frenyaa/yen-nhi-portfolio.git
git push -u origin main
```

3. On GitHub, go to **Settings → Pages → Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)`
   - Save and wait ~1–2 minutes for `https://frenyaa.github.io/yen-nhi-portfolio/` to go live.
# yen-nhi-portfolio-
# yen-nhi-portfolio-
