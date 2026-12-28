# 9JA ROOTS website

Live at **https://rootz.ng**. One static page on GitHub Pages. Made by Gemini Productions and The Future of Dance Company.

## Files

| Path | What it is |
|---|---|
| `index.html` | The whole site: logo with the four style triangles, the article, dates, email sign-up, footer. CSS and JS inside |
| `logo.png` | The 9JA ROOTS logo. The triangles are coloured by the page itself |
| `CNAME` | Tells GitHub Pages to serve the site at rootz.ng |
| `apps-script/Code.gs` | Master copy of the email sign-up backend (Google Apps Script) |

No build step. Edit, commit to `main`, and Pages redeploys in a minute or two.

## Editing content

All text is in lists near the bottom of `index.html`:

- `STYLES`: the four styles. `short` is what shows in the article; `text` is the full page when a triangle is opened. `videos` takes YouTube ids and a start time in seconds. `pioneers` takes names and Instagram links
- `ARTICLE`: the article, in order. `["style", "konto"]` drops in that style's short section
- `ORGS`: the footer links
- `ENDPOINT`: the sign-up web app URL. Empty means the form shows "Preview only"

Style colours: Traditional earth clay #b8714a, Konto red #b5362a, Shaku yellow #e0a526, Mara blue #3f63a8.

## Domain

- Registered at **DomainKing** (panel.domainking.ng). Nameservers point to ZoneEdit.
- DNS in **ZoneEdit**:
  - A `@` → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
  - CNAME `www` → joonspoon.github.io.
- GitHub repo Settings → Pages: source `main` / root, custom domain `rootz.ng`, Enforce HTTPS on.

## Sign-up form

1. Make a Google Sheet ("9ja Roots Sign-ups"), then Extensions → Apps Script, paste `apps-script/Code.gs`, save.
2. Run `setup` once to grant permissions.
3. Deploy → New deployment → Web app, execute as Me, access Anyone. Copy the `/exec` URL into `ENDPOINT` in `index.html`.
4. Later edits: paste the new code, then Deploy → Manage deployments → pencil → New version (keeps the same URL).
