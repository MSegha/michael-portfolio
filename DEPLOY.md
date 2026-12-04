# Publish the professional portfolio to your existing Netlify site

**Existing website:** https://michael-adesegha-portfolio.netlify.app/

## Recommended: GitHub → Netlify continuous deployment
1. Extract this ZIP on your computer and check that `index.html`, `netlify.toml`, `assets/`, `projects/`, and `tests/` are at the root.
2. Create a new GitHub repository, for example `michael-engineering-portfolio`. Upload all source files; keep `.github/workflows/validate.yml`. Use a **public repo** if you want employers to inspect the website source.
3. Open your **existing** Netlify site's dashboard (do not create another Netlify project if you want to preserve the existing URL).
4. Under **Project configuration → Developer settings → Continuous deployment → Repository**, link the existing GitHub repository. Netlify offers a repo-linking workflow; some accounts also show **Push to new repository**. Follow the labels in your dashboard.
5. Set the production branch to `main`. The `netlify.toml` file has `publish = "."` and no build command because this is a vanilla HTML/CSS/JS site.
6. Push a commit to `main`; after validation the production site should deploy automatically. For PRs, use Deploy Previews to review changes before merging.
7. Verify the live homepage, all four case study pages, the CV button, LinkedIn and mailto links, and the social preview.

Git-based continuous deployment is more maintainable than manually replacing the site with ZIP uploads. However, **Netlify hosting itself is professional**—the workflow, site quality and domain matter more than the provider label.

## Quick update without Git (temporary alternative)
In Netlify dashboard → your existing site → Deploys, manually deploy the extracted site **folder** (with `index.html` at its root), or use Netlify Drop while signed in to the account that owns the site. Avoid creating an unrelated new Netlify project. Check the root of any ZIP before drag-and-drop.

## Custom domain (optional)
You can keep the free `netlify.app` address; it is legitimate. If you buy an affordable personal domain, add it under **Domain management → Production domains**, follow the provider's DNS instructions and ensure HTTPS is enabled. Update canonical, `og:url`, `sitemap.xml`, `robots.txt` and any self-links after the custom domain works.

## Further improvements
- Publish real source repos for the Python, IoT, ALU projects and link them from the case study pages.
- Add credential verification URLs if you have them.
- Run ESP32 hardware validation and RTL simulation before changing project status.
- Recheck the public site and CV after any application-specific edit.

Official docs: https://docs.netlify.com/start/quickstarts/deploy-from-repository/ and https://docs.netlify.com/build/git-workflows/create-a-repo-from-netlify/
