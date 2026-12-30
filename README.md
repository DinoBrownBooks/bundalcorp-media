# BundalCorp Media

Official website for **BGHM** by Dino Brown. Dark comedy, urban crime, and grounded science fiction set in Wilmington.

This is a plain static site: HTML, CSS, and a little vanilla JavaScript. No paid services, no trackers, and no build secrets.

## Preview locally

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository root to GitHub Pages. After merge:

1. Open **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. After the first deploy, set the custom domain to `bundalcorpmedia.com` and enable **Enforce HTTPS** when GitHub offers it.

`CNAME` contains `bundalcorpmedia.com`.

### Porkbun DNS

Point the domain at GitHub Pages. Do not use wildcard records.

| Type | Host | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `dinobrownbooks.github.io` |

`bundalz.com` can be forwarded to `bundalcorpmedia.com` later at Porkbun.

## Owner TODOs

- Replace every store `href="#"` with live Amazon Kindle, Paperback, and Audible URLs.
- Point the newsletter form `action` at MailerLite or Kit. The offer is a free exclusive bonus side story. The Prequel stays exclusive to Kindle Unlimited.
- Fill in each character dossier body.
- Replace timeline placeholder entries.
- Publish bonus stories and replace the lorem template.
- Add covers for the Prequel and Volumes 5–8.
- Add blurbs for Volumes 2–8.
- Add a public contact email on the About page.

Locked logos in `assets/logos/` should be used as-is. Use `bundalcorp-logo-clean.png` on dark backgrounds. The BGHM logo has a white field, so present it on a light badge or card.
