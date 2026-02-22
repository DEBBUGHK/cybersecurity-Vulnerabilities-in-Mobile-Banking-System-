# Mobile Banking Security – Cybersecurity Vulnerabilities Awareness Website


![Project Screenshot](images/screenshot.png)  <!-- Optional: add a screenshot later -->

A modern, responsive informational website designed to educate users and developers about the most critical cybersecurity vulnerabilities in mobile banking applications. The site presents clear, actionable insights based on the OWASP Mobile Top 10 and real‑world case studies, with separate sections for threats, prevention strategies, and curated resources.

## 📋 Table of Contents
- [Overview](#overview)
- [Project Structure](#project-structure)
- [Technologies Used](#technologies-used)
- [Setup & Local Viewing](#setup--local-viewing)
- [Customization](#customization)
- [Deployment](#deployment)
- [License](#license)
- [Author](#author)

---

## Overview

Mobile banking has transformed how we manage finances, but it also introduces new attack surfaces. This project aims to bridge the knowledge gap by providing:

- A **homepage** with key statistics and featured vulnerabilities.
- A **vulnerabilities** page detailing common flaws with risk ratings and technical explanations.
- A **prevention** page with practical checklists for both end users and developers.
- A **resources** hub linking to authoritative guides, tools, and downloads.
- An **about** page describing the project’s mission and author.

All pages are fully responsive and follow a consistent, professional design language using a trust‑inspired color palette (deep blues, warm accents) and clear typography.

---

## Project Structure
mobile-banking-security/
│
├── index.html # Homepage
├── vulnerabilities.html # Detailed vulnerabilities
├── prevention.html # Mitigation strategies
├── resources.html # Links, downloads, tools
├── about.html # Project information
│
├── css/
│ ├── style.css # (Planned) main stylesheet
│ ├── responsive.css # (Planned) media queries
│ └── theme.css # (Optional) dark/light mode
│
├── js/
│ ├── main.js # (Planned) general interactivity
│ ├── charts.js # (Planned) Chart.js init
│ └── analytics.js # (Optional) tracking
│
├── images/
│ ├── hero-bg.jpg # Hero background (Unsplash)
│ ├── icons/ # Custom icons (SVG/PNG)
│ ├── screenshots/ # Mockups, diagrams
│ └── infographics/ # (Optional) visual data
│
├── assets/
│ ├── fonts/ # Custom fonts (optional)
│ └── docs/ # PDFs (checklists, whitepapers)
│
└── README.md


> **Note:** The HTML files provided in this repository already include embedded CSS and JavaScript for simplicity. You can later move them into the separate files shown above to keep the codebase organized.

---

## Technologies Used

- **HTML5** – semantic markup
- **CSS3** – custom properties (variables), flexbox, grid, media queries
- **JavaScript (ES6)** – interactive menu, chart rendering, checklist toggle
- **Font Awesome** (v6) – icon library
- **Chart.js** (v4) – data visualisation on the homepage and vulnerabilities page

All external libraries are loaded via CDN – no build tools required.

---

---
## Author

- Ugochukwu Michael .S. (Senior Developer)
- Umar 