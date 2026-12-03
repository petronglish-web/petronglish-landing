# Petronglish landing site

Bilingual (English and Arabic, right-to-left) landing page for the Petronglish live online petroleum-English course, with a Google Form for registration and an Enrollment Agreement page. Payment is arranged manually on WhatsApp.

There is no build step, no framework and no server. The website is plain HTML, CSS and JavaScript in the `site/` folder.

## Structure

```text
site/                     Everything that gets deployed
  index.html              Landing page
  agreement/index.html    Enrollment Agreement (English and Arabic, switch in the header)
  assets/css/             style.css (landing), agreement.css
  assets/js/              config.js (your settings), main.js, agreement.js
  assets/logo/            Logo SVGs, favicon, touch icon
  404.html  robots.txt  _headers  .nojekyll
apps-script/
  petronglish-form.gs     Builds the Google Form (run once in script.google.com)
docs/
  launch-checklist.md     Check these before going live
  agreement-open-items.md Items for your lawyer and for you to confirm
.github/workflows/
  pages.yml               Deploys site/ to GitHub Pages on every push to main
```

Only `site/` is published. `docs/` and `apps-script/` stay private to the repository.

## Settings

Edit `site/assets/js/config.js`:

| Setting | What it does |
|---|---|
| `formUrl` | Public link of the Google Form. The form is embedded on the page. |
| `whatsappNumber` | International format, digits only (for example `213XXXXXXXXX`). While empty, the footer WhatsApp button stays hidden. |
| `agreementUrl` | Where the agreement lives. Keep `agreement/` unless you move it. |

Page text for both languages is in the `T` object at the top of `site/assets/js/main.js` (the agreement text is in `site/agreement/index.html`). Prices appear in `index.html` and in `main.js` (the "from 7,200 DZD" line), so change them in both places.

## Preview locally

```bash
python3 -m http.server 8000 --directory site
```

Open http://localhost:8000. Use a local server rather than opening the file directly, so the Google Form embed behaves like it will online.

## Deploy

### GitHub Pages (included)

1. Create a new GitHub repository and push this folder:
   ```bash
   git init -b main
   git add .
   git commit -m "Initial Petronglish site"
   git remote add origin https://github.com/YOUR-USER/YOUR-REPO.git
   git push -u origin main
   ```
2. In the repository go to **Settings > Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` publishes `site/`. Watch it under the **Actions** tab. The live address appears in the run summary.
4. Custom domain: in **Settings > Pages** add your domain, add the DNS records GitHub shows you, then tick **Enforce HTTPS**.

### Netlify, Vercel or Cloudflare Pages

Import the repository, leave the build command empty, and set the output (publish) directory to `site`.

## After the site is live

1. **Agreement link in the form script.** In `apps-script/petronglish-form.gs` set `AGREEMENT_URL` to your real address, for example `https://your-domain.dz/agreement/`. The script refuses to run until you do. For the form you already have, open its checkbox question in Google Forms and replace the links in the help text with the real ones (the Arabic link ends in `#ar`).
2. **WhatsApp number.** Set it in `config.js`, and in the script set `WA_NUMBER` and run `updateWhatsApp()` so the form confirmation message links to WhatsApp too.
3. Work through `docs/launch-checklist.md`.

## Changing the agreement

Each version of the agreement has a number (shown on the page and in the form checkbox label). When the text changes:

1. Increase the version in `site/agreement/index.html` (both languages) and `AGREEMENT_VERSION` in the script.
2. Keep the old version: the git history and a tag (`git tag agreement-v1.0`) are your record of what each learner agreed to.
3. Update the checkbox question in the form to the new version number.

The form's timestamp plus the version in the checkbox label are your record of when each learner agreed. Google Forms does not record IP addresses.

## Notes

- The Google Form must accept responses and must not require sign-in, otherwise learners cannot submit it from the page.
- Fonts (Lato, Cairo, Caveat) load from Google Fonts. Without them the page falls back to system fonts.
- No analytics or cookies are used. Language choice is remembered in the browser's local storage.
