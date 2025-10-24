# AlgoChains Documentation Site

Standalone documentation site for docs.algochains.io

## Deploy to Vercel

```bash
cd docs-site
vercel deploy --prod
```

## Set Custom Domain

1. Go to Vercel project settings
2. Add domain: `docs.algochains.io`
3. Update DNS:
   - Type: CNAME
   - Name: docs
   - Value: cname.vercel-dns.com

## Local Development

```bash
cd docs-site
python -m http.server 8000
# or
npx serve
```

Then visit: http://localhost:8000

## Structure

- `index.html` - Main docs viewer (loads markdown files)
- `vercel.json` - Vercel routing config
- `../docs/` - Markdown documentation files

## How It Works

The site loads markdown files from the `/docs` folder and renders them with marked.js. All navigation is client-side using URL hashes.
