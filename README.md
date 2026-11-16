# ଲକ୍ଷ୍ମୀପୁରାଣ · laxmipurana.com

Statically exported Next.js archive presenting both traditions of Balarama Dasa's *Laxmipurana* in Odia:
- **ପ୍ରାଚୀନ ଲକ୍ଷ୍ମୀପୁରାଣ** (`/prachina-laxmipurana`) — classical *Dandi* metre palm-leaf manuscript version
- **ମାଣବସା ଲକ୍ଷ୍ମୀପୁରାଣ** (`/manabasa-laxmipurana`) — traditional *Chaudakshari* ritual recitation version

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Static Export

```bash
npm run build
```

Generates the static site in `out/` (configured via `output: "export"` in `next.config.ts`), including `CNAME`, `.nojekyll`, `robots.txt`, `sitemap.xml`, and `404.html`.

## GitHub Pages & Custom Domain (`laxmipurana.com`)

Deployment is automated via [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) on every push to `main`:

1. **GitHub Repository Settings**:
   - Navigate to **Settings → Pages**.
   - Under **Build and deployment → Source**, select **GitHub Actions**.
   - Set **Custom domain** to `laxmipurana.com` and enable **Enforce HTTPS** once DNS verification finishes.
2. **DNS Records (`laxmipurana.com`)**:
   - Add four `A` records on `@` pointing to GitHub Pages IPv4 addresses:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - (Optional IPv6) Add four `AAAA` records on `@`:
     - `2606:50c0:8000::153`
     - `2606:50c0:8001::153`
     - `2606:50c0:8002::153`
     - `2606:50c0:8003::153`
   - Add a `CNAME` record on `www` pointing to `<your-github-username>.github.io`.
