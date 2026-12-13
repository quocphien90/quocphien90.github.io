# Phien Pham’s personal wiki

[View the CV](https://quocphien90.github.io/)

The site uses Astro, Tailwind CSS and self-hosted fonts. The profile, work examples, career history, skills, and education live in [one Markdown file](src/content/cv.md). Keep role and project IDs stable so existing links continue to work.

## Local development

Use Node.js 24 and pnpm 11.25.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Release checks

Run `pnpm build` and `pnpm test`, then `pnpm preview` to review the page. Check mobile navigation, project links, and the Print CV view. Keep private contact data, original documents, and preview files out of this public repository.

A push to `main` runs the Pages workflow. Only the built `dist` directory is deployed. The repository’s Pages source should be GitHub Actions.
