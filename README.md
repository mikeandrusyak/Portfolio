# Portfolio

Personal portfolio and CV of Mykhailo Andrusiak: <https://mykhailo-andrusiak.vercel.app>

Built with Next.js 15 (Pages Router), React 19, TypeScript, Tailwind CSS 4 and Framer Motion. Hosted on Vercel.

## Run locally

You need [Node.js](https://nodejs.org) 20 or newer. No environment variables are required.

```bash
npm install     # first time only, and after dependencies change
npm run dev
```

Open <http://localhost:3000>. The page reloads when you save a file. Stop the server with `Ctrl+C`.

If port 3000 is busy, choose another one:

```bash
npm run dev -- -p 3001
```

To check the production version before publishing:

```bash
npm run build
npm run start
```

An internet connection is needed for the Google font and the embedded project pages.

## Pages

| URL | Content |
| --- | --- |
| `/` | About, experience, featured projects |
| `/projects` | All projects |
| `/projects/<slug>` | One project, with its case study embedded |
| `/cv` | Printable CV (use the **Print / Save as PDF** button) |

## Where to edit

| What | File |
| --- | --- |
| Work experience (home page and CV) | `data/experience.ts` |
| Projects | `data/projects.ts` |
| CV summary, contacts, skills, education, languages | `data/cv.ts` |
| Home page text, links and meta tags | `pages/index.tsx` |
| CV layout and print styles | `pages/cv.tsx` |
| Global styles | `styles/globals.css` |
| Favicon, social preview image, `robots.txt`, `sitemap.xml` | `public/` |

Contact links on the home page are written directly in `pages/index.tsx`, so update them there as well as in `data/cv.ts`.

## Add a project

Each project's case study is a GitHub Pages site in its own repository. This site embeds it through `/api/projects/remote`, which only accepts pages from `mikeandrusyak.github.io`.

1. Publish the case study with GitHub Pages.
2. Add an entry to `data/projects.ts`:

```ts
{
  title: 'My Project',
  description: 'One or two sentences.',
  github: 'https://github.com/mikeandrusyak/my-project',
  slug: 'my-project',
  liveUrl: 'https://mikeandrusyak.github.io/my-project/',
  embedUrl: '/api/projects/remote?url=https%3A%2F%2Fmikeandrusyak.github.io%2Fmy-project%2F',
  href: '/projects/my-project',
  tags: ['Python', 'Data Analysis'],
  featured: false,
},
```

The home page shows the first four projects with `featured: true`. Add the new page to `public/sitemap.xml` too.
