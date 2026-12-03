# portfolio

claude opus 5.5 high + a bunch of design iterations

unfortunately vibe coded as much is nowadays

files to update for data:

- `src/data/site.ts`:
    - name, city, `timeZone`, email, repo, links
    - `cv.pdf`, if needed, goes in `/public`.
- `src/data/experience.ts`
    - two intro lines + your timeline
    - logos go in `/public/logos/`, referenced as `logo: '/logos/acme.svg'`
- `src/data/projects.ts`.
- `astro.config.mjs`: set `site` to your domain.
