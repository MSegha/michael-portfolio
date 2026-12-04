# Professional portfolio redesign — 3 December 2026

## What changed versus the prior live website

1. **Recruiter-first homepage** — replaced the prominent local test terminal and test counts with a clear engineering introduction, study background and opportunity goal.
2. **Product case study first** — The Wall is presented as a co-created platform, with Michael's specific contributions stated as backend architecture and frontend design theme. Features attributed to the team are differentiated.
3. **Distinct project presentations** — results management, environmental monitoring and 4-bit ALU have individual project pages describing purpose, technical design, verification and limitations.
4. **New visual identity** — responsive navigation, minimal dark-blue/white design system, original CSS-only conceptual diagrams, consistent typography and mobile-friendly layout.
5. **Updated CV** — current amended version included: SIWES objective, B.Sc. (in view), Certifications section.
6. **Credentials** — user's four reported completed certifications are presented as completed; verification URLs not yet provided.
7. **Contact** — working email, LinkedIn, telephone and PDF résumé links. No inert fake submit form.
8. **Deployment practice** — self-contained source, netlify.toml, sitemap, meta tags, OG image, 404 page, link/asset tests and GitHub Actions workflow.

## What was checked

- Six HTML files and their local links/resources: passed the included Python smoke test.
- JavaScript syntax: passed Node `--check`.
- Browser rendering: desktop (1440 px), tablet (768 px) and mobile (390 px); no horizontal overflow; mobile menu Escape handling checked; The Wall case study rendered.
- Source includes a real local CV PDF, not a placeholder.

## Still to do

- This package has **not yet been deployed to the user's Netlify account**. It is ready for the user to deploy to the existing site.
- GitHub repositories for the individual projects have not been supplied, so the site does not pretend the project source is publicly linked.
- Certificate verification links have not been provided.
- Physical ESP32 testing and running the ALU Verilog in an HDL simulator remain incomplete/unverified; the site explicitly says so.
- The site diagram for The Wall is a conceptual illustration, clearly labelled, not a screenshot of the production platform.

## Version notes

This is a new static implementation informed by the previously deployed public portfolio and the latest CV, not a byte-for-byte edit of unavailable previous source ZIPs.
