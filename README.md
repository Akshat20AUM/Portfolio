# Akshat Kishor Raut — Personal Portfolio

A 5-page editorial-style personal portfolio showcasing my projects, certifications, experience, and independent tech venture **NOKAS Studio**. Built with lightweight vanilla web technologies and deployed securely on AWS at **$0/month**[cite: 8].

**Live Site:** [https://da8mo2tinm3b8.cloudfront.net](https://da8mo2tinm3b8.cloudfront.net)

---

## Pages & Features

- **Home (`index.html`)** — Editorial hero section, NOKAS Studio introduction, and featured project cards.
- **Work (`work.html`)** — Filterable showcase (`All`, `Web & AI Apps`, `Cloud / Tool`, `Game Dev`) with hover preview cards, click-to-open detail modals, and Experience timeline (including Founder of NOKAS Studio).
- **About (`about.html`)** — Background, quick snapshot, education & experience timeline, and career roadmap.
- **Certifications (`certifications.html`)** — Credentials from IBM, Outskill, Google Cloud, and NVIDIA, plus categorized tech stack pills.
- **Contact (`contact.html`)** — Inline SVG contact badges (Email, GitHub, LinkedIn, AWS Builder Center `@acenota07`), one-click copy-to-clipboard email button, and serverless contact form via **Web3Forms**.
- **SEO & Sharing** — Inline SVG `ar.` favicon, Open Graph metadata, and direct Google Drive Résumé PDF link in the navbar.

### Featured Projects
1. **Namizone Portal** — Role-based campus LMS and academic management prototype (HTML5, CSS3, Vanilla JS).
2. **The HandType Cricket: Finger Clash Arena** — Browser-based 0–6 hand cricket game with 3D coin toss, Classic/Timed/Super Over modes, stats, and 1080×1080 share cards.
3. **MindForge-AI** — AI-assisted quiz and flashcard generator built with Next.js, React, TypeScript, and Tailwind CSS.
4. **Cloud Infrastructure & Data Sandbox** — Hands-on GCP exploration covering Cloud Storage, Pub/Sub, API Gateway, Vertex AI, and Looker.

---

## Cloud Architecture

| Layer | Service / Tool | Purpose |
| :--- | :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JS | Fast static pages with zero framework overhead |
| **Origin Storage** | Amazon S3 (`ap-south-1`) | Private object storage (`akshat-raut-portfolio-2026`)[cite: 8] |
| **CDN & HTTPS** | Amazon CloudFront | Global edge delivery (`Akshat-Portfolio-prod`, Free plan)[cite: 8] |
| **Origin Security** | Origin Access Control (OAC) | Restricts S3 access strictly to CloudFront[cite: 8] |
| **Edge Protection** | AWS WAF | Baseline protection against common web vulnerabilities[cite: 8] |
| **Contact Form** | Web3Forms | Client-side form handling with no backend server |
| **Deployment** | Git + AWS CLI | `aws s3 sync` + CloudFront cache invalidation[cite: 8] |

---
![Distributions CloudFront Global Portal Screenshot](assets/Cloudfront.png)

---
## Project Structure

```text
portfolio/
├── index.html
├── about.html
├── work.html
├── certifications.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    ├── profile.jpg
    ├── namizone.png
    ├── handtype-cricket.jpg
    ├── mindforge.png
    └── gcp-sandbox.png
