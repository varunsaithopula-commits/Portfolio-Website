# Varun Sai — SAP ABAP Cloud Developer Portfolio

A clean, Apple Pro Light-inspired developer portfolio built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

## Features

- **Apple Pro Light Default + Dark Mode Toggle**: Persisted theme switcher with `#FFFFFF` / `#F5F5F7` light titanium surfaces and `#0066CC` accents.
- **Sticky Glassmorphism Navigation**: Active section tracking, GitHub quick link, theme toggle, and accessible mobile menu.
- **Hero & Technical Specification Panel**: Concise overview, certification badge, metadata highlights, and hardware-style SAP specification matrix.
- **Interactive Featured Projects**: Keyboard-accessible project selector with SAP RAP, ABAP Cloud, and Core ABAP implementation details.
- **Technical Skills Bento**: Visual priority for SAP Technologies alongside programming/web skills and databases/tools.
- **Verified Certifications**: Direct external verification links for SAP Certified – Back-End Developer – ABAP Cloud (Credly), SAP Learning, Unstop, and Skillsoft.
- **Education & Contact**: Clean timeline, direct email/phone links, copy-to-clipboard with feedback, and dynamic footer copyright.
- **Smart Resume Button**: Automatically serves `public/resume/Varun_Sai_Resume.pdf` when present, or opens a print-to-PDF Resume Preview modal with zero broken links.

## Adding Your Resume PDF

Place your actual resume PDF at:

```text
public/resume/Varun_Sai_Resume.pdf
```

Once placed there, clicking **Download Resume** automatically downloads `/resume/Varun_Sai_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deployment

Deploy the generated `dist/` output directly to **Vercel**, **Netlify**, or **GitHub Pages** (`npm run build`).
