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

