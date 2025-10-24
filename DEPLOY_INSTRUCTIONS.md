# Deploy AlgoChains Documentation Site

## 🚀 Deploy to Vercel (New Project)

```bash
cd docs-site
vercel deploy --prod
```

**IMPORTANT:** When prompted:
1. ✅ "Set up and deploy?" → **YES**
2. ✅ "Which scope?" → **AlgoChains**
3. ❌ "Link to existing project?" → **NO** (Create NEW project)
4. ✅ "Project name?" → **algochains-docs** (or any name you want)

This will create a **separate project** for your docs site.

## 📋 After Deployment

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Find your new **algochains-docs** project
3. Go to **Settings** → **Domains**
4. Add domain: `docs.algochains.io`
5. Update DNS:
   - Type: CNAME
   - Name: docs
   - Value: cname.vercel-dns.com

## 🧪 Test Locally First

```bash
cd docs-site
python -m http.server 8000
```

Visit: http://localhost:8000

## ✅ Your URLs

After setting up the custom domain, all these will work:

```
https://docs.algochains.io/#getting-started
https://docs.algochains.io/#create-account
https://docs.algochains.io/#subscribe-strategy
https://docs.algochains.io/#cancel-subscription
https://docs.algochains.io/#alpaca-setup
https://docs.algochains.io/#api-reference
https://docs.algochains.io/#webhooks
etc.
```

## 🎯 Ready for Figma

Once deployed, update your Figma sidebar links to use:
- `https://docs.algochains.io/#getting-started`
- `https://docs.algochains.io/#create-account`
- etc.

All 21 documentation pages will work! 🎉
