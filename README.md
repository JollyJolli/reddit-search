# Reddit Search by Formen — website

Static official website for the independent Reddit Search ChatGPT plugin. The website source is separate from the private plugin source. It uses Astro, TypeScript, Tailwind CSS, and Lucide icons. It has no backend, database, API keys, analytics, or paid dependencies.

## Local development

Requires a current Node.js LTS release and npm.

```bash
cd website
npm install
npm run dev
```

Open the localhost URL printed by Astro. To check the production build and serve it locally:

On this Windows workspace, the development site is available in a normal browser at **http://127.0.0.1:4321/** while `npm run dev -- --host 127.0.0.1` is running. It works outside Codex on this computer; it is not a public Internet URL.

```bash
npm run build
npm run preview
```

`npm run build` runs `astro check` before generating the static site in `dist/`. Commit the generated `package-lock.json` after installation for reproducible Vercel builds.

## Publish with GitHub and Vercel

1. Push this repository to GitHub. If `website/` is the project subdirectory, keep it as Vercel's **Root Directory**. Do not include private ChatGPT plugin source or credentials.
2. In Vercel, choose **Add New → Project**, import the GitHub repository, and select the `website` root directory.
3. Use Vercel's Astro framework preset. Build command: `npm run build`; output directory: `dist`; install command: `npm install` (or `npm ci` once a lockfile is committed). No environment variables are needed.
4. Deploy only after the publication checklist below is complete and deployment is authorized.
5. In the Vercel project's **Settings → Domains**, add `rs.formen.cc`. Vercel will display the DNS record(s) required for this exact project and domain.
6. In Cloudflare DNS for `formen.cc`, create or update only the `rs` record(s) using the **exact type, name, and target shown by Vercel**. Do not guess an IP or CNAME target. Vercel may ask for a verification TXT record. Follow its displayed instructions and check Vercel's domain status. Consider setting the Cloudflare record to **DNS only** while verifying, then follow Vercel's current guidance for proxy and TLS configuration.
7. Once Vercel shows the domain as configured and HTTPS is working, check `https://rs.formen.cc`, internal pages, `robots.txt`, and `sitemap-index.xml`.

No DNS records have been changed and nothing has been deployed by this repository.

## Configure the public plugin listing

Edit **one file**, `src/config/site.ts`, and set `installUrl` to the verified public ChatGPT listing URL after release. Until then, the homepage displays **Coming soon to ChatGPT**, and support explains that installation is unavailable. Also add a verified `contactEmail` and/or `bugReportUrl` in the same file before publication. Do not invent these values.

## Publication checklist

- [ ] Confirm the plugin is publicly released and set the verified `installUrl`.
- [ ] Supply and verify a developer contact email and/or public bug-reporting URL. Add it to `src/config/site.ts`.
- [ ] Have the developer review and approve the privacy and terms drafts. Confirm the operator's legal identity, any required address or jurisdiction, effective dates, rights holder, applicable privacy obligations, and actual hosting/analytics settings. The drafts are marked `noindex` until approved.
- [ ] Decide whether to remove the draft notices and `noindex` from `/privacy/` and `/terms/` after approval.
- [ ] Confirm the exact Vercel DNS records shown in the project dashboard before editing Cloudflare.
- [ ] Re-run `npm run build` and inspect desktop/mobile layouts, links, theme switch, and copy buttons after final content changes.

## Architecture and limits

- `src/config/site.ts`: product links and verified contact settings.
- `src/layouts/Base.astro`: metadata, JSON-LD, header/footer, and small browser interactions.
- `src/components/`: reusable brand, navigation, footer, and FAQ.
- `src/pages/`: homepage, support, legal drafts, and custom 404.
- `src/styles/global.css`: responsive design and dark/light themes.
- Motion includes staged hero entrance, scroll reveals, animated demo details, and hover feedback. `prefers-reduced-motion` disables decorative motion.
- `public/`: original SVG identity, social card, and robots rules.

The plugin guides ChatGPT's available web tools to research public Reddit content. It does not use the Reddit API and cannot guarantee complete search coverage. The product demonstration is explicitly illustrative and does not display live results.
