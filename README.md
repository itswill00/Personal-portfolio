# wldnanatayya.com

Portfolio for **Muhammad Wildhan Anatayya**, a software engineer working on Android and Linux, based in Ngawi, East Java.

Built with React, Vite, Tailwind CSS and Framer Motion. Deployed as a static build behind nginx.

## Stack

- React 18 + Vite
- Tailwind CSS
- Framer Motion (LazyMotion) and Lenis smooth scroll
- SWR for the GitHub API (repo count and project cards, cached 5 minutes)
- Self-hosted Inter variable font

## Development

```bash
cd client
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into client/dist
npm run preview  # serve the build locally
npm run lint
```

The GitHub username is read from `client/.env`:

```
VITE_GITHUB_USERNAME=itswill00
```

Optional: `VITE_API_URL` enables a contact endpoint at `/api/v1/contact`. Without it the contact form falls back to a pre-filled `mailto:`.

## Deploy

```bash
cd client
npm run build
rsync -a --delete dist/ /var/www/wldnanatayya.com/
chown -R www-data:www-data /var/www/wldnanatayya.com
```

nginx serves the SPA with a fallback to `index.html`, immutable caching for `/assets/` and `no-cache` for the HTML entry point.

## Structure

```
client/
  public/            favicons, manifest, sitemap, OG image, fonts
  src/
    components/      layout, background, liquid glass, icons
    config/          identity and contact details, search index
    pages/           Home, About, Skills, Projects, Contact, NotFound
    utils/           fetchers and form helpers
    index.css        design tokens, glass, aurora, motion fallbacks
```
