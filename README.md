# Bhumika — Personal Portfolio (`bhumika-portfolio`)
website link: https://bhumika-software-developer-ai-portfolio.ai.studio
A modern, responsive personal developer portfolio built for **Bhumika**, a second-year B.Tech Computer Science and Engineering student at **REVA University**, showcasing academic background, technical skills, AI & computer vision projects, certifications, achievements, resume preview/download, and contact integration.

## Overview & Features

- **Hero & Academic Summary**: Split-column hero with profile portrait, quick resume download, project navigation, GitHub/LinkedIn links, and academic metrics strip.
- **About & Education Timeline**: Detailed engineering background and vertical academic timeline covering REVA University (B.Tech CSE, 9.6 CGPA in first year), Class XII (94%), and Class X (92%).
- **Categorized Technical Skills**: Interactive category filter across Programming Languages, Web Technologies, Frameworks & Backend, Databases, AI & Computer Vision, and Developer Tools.
- **Featured Projects**:
  - *Driver Behaviour Anomaly Detection Using Deep Learning*
  - *TrafficMind AI – Municipal Vision Ops*
  - *Library Hub – Smart Campus Library Platform*
  - Includes interactive project details, technology breakdowns, GitHub repository links, and live demo links where available.
- **Certifications & Achievements**: Editable certification structure for IBM, Wadhwani Foundation, and Udemy, alongside academic milestones and NCC Cadet participation.
- **Resume Preview & Download**: Embedded PDF viewer (`public/resume.pdf`) with a structured fallback view, `View Resume` (new tab), and `Download Resume` actions.
- **Validated Contact Form**: Client-side input validation and EmailJS integration (`@emailjs/browser`) with a direct `mailto:` draft fallback when EmailJS environment variables are not configured.

## Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Build Tool**: Vite
- **Email Service**: EmailJS (`@emailjs/browser`)
- **Deployment Target**: Vercel / GitHub

## Project Structure (Google Antigravity Compatible)

```text
bhumika-portfolio/
├── public/
│   └── resume.pdf              # Replace with your exact PDF resume
├── src/
│   ├── assets/images/          # Portfolio profile and project visuals
│   ├── components/             # Modular UI sections & accessible modals
│   ├── data/
│   │   └── portfolio.ts        # Centralized editable profile, links & projects
│   ├── types/
│   │   └── portfolio.ts        # Strict TypeScript interfaces
│   ├── App.tsx                 # Root application layout
│   ├── index.css               # Tailwind v4 theme tokens & typography
│   └── main.tsx                # React entry point
├── .env.example                # Public EmailJS environment variable template
├── index.html                  # Document metadata & Google Fonts
├── package.json
├── tsconfig.json
├── vercel.json                 # Vercel SPA & static asset routing config
└── vite.config.ts
```

## Updating Content & Resume

1. **Profile, LinkedIn, Project Links & Certifications**: Edit `src/data/portfolio.ts`.
   - Paste your LinkedIn profile URL into `PROFILE.linkedinUrl`.
   - Update per-project `githubUrl` and `liveDemoUrl` fields inside `PROJECTS`.
   - Add individual certificates inside `CERTIFICATIONS[i].certificates`.
2. **Replace Resume PDF**: Place your existing PDF file at `public/resume.pdf` (keeping the exact filename `resume.pdf`). No code changes are required.

## Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure EmailJS in .env.local
cp .env.example .env.local
# Add your EmailJS Service ID, Template ID, and Public Key

# 3. Start local development server (http://localhost:3000)
npm run dev
```

## Build & Type-Check

```bash
# Run TypeScript type check
npm run lint

# Build production bundle into dist/
npm run build
```

## GitHub Repository Setup (`bhumika-portfolio`)

```bash
git init
git add .
git commit -m "Initial commit: Bhumika developer portfolio"
git branch -M main
git remote add origin https://github.com/bhumikan62365/bhumika-portfolio.git
git push -u origin main
```

> **Security Note**: `.env*` files (except `.env.example`) are ignored by `.gitignore`. Never commit API keys or private credentials to GitHub.

## Vercel Deployment Guide

1. Push the `bhumika-portfolio` project to your GitHub account (`https://github.com/bhumikan62365/bhumika-portfolio`).
2. Log in to [Vercel](https://vercel.com/) and connect your GitHub account.
3. Click **Add New → Project** and import the `bhumika-portfolio` repository.
4. Verify the build settings (pre-configured via `vercel.json`):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Under **Environment Variables**, add your EmailJS public keys if using EmailJS:
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
6. Click **Deploy**. Once complete, Vercel provides your live public URL (e.g., `https://bhumika-portfolio.vercel.app`) and serves `/resume.pdf` directly from `public/resume.pdf`.
