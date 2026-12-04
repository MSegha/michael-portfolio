# Michael Adesegha — Professional Portfolio

A custom-designed, fully responsive, static portfolio for **Adesegha Moyosoreoluwa Michael**, 400-level Computer Engineering student at the University of Lagos.

**Public URL:** https://michael-adesegha-portfolio.netlify.app/

## Features
- No external frontend dependencies or remote fonts; responsive and fast to load.
- Original editorial layout with The Wall as the featured collaboration.
- Dedicated technical case study pages for The Wall, Student Results Manager, Environmental Monitor and 4-bit ALU.
- The latest amended CV (Objective, degree in view, Certifications heading) in `assets/Michael_Adesegha_CV.pdf`.
- Working navigation, direct email and phone links, accessible mobile menu, reduced-motion support.
- SEO metadata, sitemap, social share preview, 404 page, Netlify config, basic security headers and validation workflow.

## Open locally
```sh
python3 -m http.server 8000
```
Open http://localhost:8000. Use a local web server so `/assets/...` links work on every page. Double-clicking `index.html` with a `file://` URL may not work for all paths.

## Verify before publishing
```sh
python3 tests/check_site.py
node --check assets/main.js
```

## Deploy to the existing Netlify URL
See `DEPLOY.md`. The recommended workflow is a GitHub repository connected to the **existing** Netlify site, so it retains your current URL and deploys after each push.

## Before adding repository links
GitHub project repositories have not been supplied, so none are invented here. Add actual GitHub repository URLs to case study pages once published. Add certificate verification links when you have them. The Wall is credited as a collaborative project; the IoT physical hardware and RTL simulator are not presented as validated.
