# Experiment 10: Version Control and GitHub Submission

## Aim
Push the MongoDB and Express project to GitHub with a proper `README.md`, `.gitignore`, and clean folder structure without exposing secrets.

## Commands Used
```bash
git init
git add .
git commit -m "Experiment 10: Version control and GitHub submission"
git branch -M main
git remote add origin https://github.com/shreyanshsp1501/FSD-Workshop-I-Experiments.git
git push -u origin main
```

## Repository Setup
- **GitHub Repository:** `https://github.com/shreyanshsp1501/FSD-Workshop-I-Experiments`
- **Remote (`origin`):** `https://github.com/shreyanshsp1501/FSD-Workshop-I-Experiments.git`
- **Branch:** `main`
- `README.md`, `.gitignore`, `output/`, and all 12 sequential experiment folders (`Experiment-01-Event-Loop/` through `Experiment-12-MERN-Student-System/`) are organized cleanly.
- `.gitignore` ensures `node_modules/`, `.env`, and `*.log` files are excluded from Git (only `.env.example` templates are committed).
- Verified live repository (`200 OK`, sequential commits, no `node_modules/` or `.env`) and saved screenshot to `output/Experiment-10.png`.
