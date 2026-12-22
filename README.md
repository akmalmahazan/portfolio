# Akmal Arif · portfolio

A one-page portfolio with a page per project, built with Vite + React, Motion and Lenis.
Design direction: fire lookouts above the clouds, the people who keep an eye on things.
Grey, silver and yellow, black and white landscapes, one accent (`--color-accent` at the top of `src/styles.css`),
and the Plus Jakarta Sans typeface (SIL Open Font License).

## Run it

You need Node.js (LTS). Then, in this folder:

```bash
npm install      # once, downloads the libraries into node_modules/
npm run dev      # starts a local server at http://localhost:5173 with live reload
npm run build    # makes the production site in dist/
npm run preview  # serves dist/ locally, to check the build before deploying
```

## Edit the words: `src/data.js`

Your details, projects, tech stack and certificates live in `src/data.js`.
The headings and short intro lines are in `src/components/Sections.jsx`.

- **An empty string `''` means "not set".** The site hides whatever is empty.
- **Avoid em dashes (—)** in visible text. Use a comma, colon or "to".

### What you can change

| You want to… | Edit this in `data.js` |
| --- | --- |
| Edit a project | the matching object in `projects` |
| Add a project | copy a whole `{ ... }` block in `projects`, give it a new unique `id`. Every project gets a card and a page. |
| Change the moving "Tech stack" row | `techStack`. Only list tools you used, and only ones with a logo in `src/logos.js`. |
| Change the GitHub section | `githubSection`: the username, which repositories to hide, and how many to show |
| Change or remove the music | `music`: the song file (in `public/`) and its volume. `file: ''` removes the record player |
| Add a certification or course | add an object to `credentials`, with `kind: 'certification'` or `kind: 'course'` |
| Add a verify link to a credential | set its `verify: 'https://...'`. The title becomes a link. |
| Change a credential's date | set its `date: 'Mon YYYY'` |

### Project fields

```js
{
  id: 'mailshield',          // used in the URL: #case-mailshield (letters, numbers, dashes)
  label: 'Final-year project',
  title: 'MailShield AI',
  short: 'One line.',
  stack: ['Python', ...],    // shown on the project page
  role: '...', when: '...', status: '...',
  live: '',                  // set a URL → "Open the site" on the card and project page
  repo: '',                  // set a URL → "See the code" on the project page
  image: 'mailshield',       // a screenshot name (see below). Leave out to use the drawing
  imageAlt: '',              // describe the screenshot for screen readers
  story: [['Heading', 'Text'], ...], // add a third item for pictures: [['name', 'alt', 'caption']] (960 × 540, public/img/name.webp)
}
```

The first project is shown big, the next two as an equal pair, and the rest three in a row.

## Add screenshots

Save a **16:9** screenshot twice in `public/img/`: `name-1920.webp` (1920 × 1080) and `name-960.webp` (960 × 540).
Then set `image: 'name'` and `imageAlt` on the project in `data.js`.

A project without a screenshot uses the drawing with the same `id` in `src/components/Illustrations.jsx`.

## The landscape photos

`smoke`, `ridges` and `desolation` in `public/img/` are from Wikimedia Commons (CC BY-SA 4.0).
`name-colour.webp` is the same photo in colour (2560 wide). With a mouse, moving over a background brushes
that colour in; see `src/components/ColourBrush.jsx`. Phones and tablets never download it.

The licence requires the credits in the footer, so keep them while you use the photos.

## Logos

The moving tech stack row shows logos automatically,
matched by the name you write in `data.js` (e.g. `'PostgreSQL'`). They come from
[Simple Icons](https://simpleicons.org) (CC0), in each brand's own colour; see `src/logos.js`.

Wazuh, Suricata, AbuseIPDB, Nmap, sqlmap, PRTG and SHAP use official logo files in `public/logos/`.
**NLTK and LIME** have no official logo, so they appear as text on the MailShield page. To add a logo:

1. Save the official logo (SVG or PNG with a transparent background) in `public/logos/`, e.g. `public/logos/lime.png`.
2. In `src/logos.js`, add it to `FILES`:  `lime: { src: '/logos/lime.png', ratio: 1 },`
   (`ratio` is width ÷ height. Add `wordmark: true` if the logo is the name written out, like Wazuh's.)

For a credential, the `logo` field in `data.js` picks the company logo shown beside it.

## Update your resume

Your PDF is at **`public/resume.pdf`**. To update it, replace that file and keep the same name.

The menu's "Resume" link opens it in a new tab. To hide the link, set `person.resume` to `''` in `data.js`.

## Change your photo

Replace `public/akmal-cut.webp` (960 × 960) and `public/akmal-cut-480.webp` (480 × 480). Both need a transparent background,

## Deploy on Vercel

The site uses hash URLs (`#case-mailshield`), so it needs **no server configuration**. Refreshing or sharing a project link just works.

1. Put this folder on GitHub (a new repository, e.g. `portfolio`).
   `node_modules/` and `dist/` are already in `.gitignore`.
2. Go to vercel.com, sign in with GitHub, choose **Add New → Project**, and pick the repository.
3. Vercel detects Vite automatically. Check the settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**. Every later `git push` redeploys automatically.

### Security headers

`vercel.json` sets security headers. One of them, `Content-Security-Policy`, lists the outside sites the page may use.
If you add something from a new site (an image, font, video or API), add that site there too, or browsers will block it on the live site.

Netlify works the same way: build command `npm run build`, publish directory `dist`.

## How the code is organised

```
src/
  data.js              all content
  styles.css           all styles (CSS variables at the top)
  App.jsx              chooses home or project page from the URL hash; handles scrolling between pages
  main.jsx             starts React
  lib/
    router.js          tiny hash router (#case-<id> → project page)
    scroll.js          Lenis smooth scrolling + "scroll to section with nav offset"
    media.js           hooks for media queries (mouse vs touch, reduced motion)
  components/
    Sections.jsx       nav, hero, about, certificates, contact and footer
    Work.jsx           project cards with "Read more"
    ProjectPage.jsx    one project's page
    Photos.jsx         drifting landscapes, and pictures that develop from grey to colour
    Illustrations.jsx  the drawings, for projects without a screenshot
    TechStack.jsx      the moving row of logos
    Logo.jsx           one logo, found by name
```

### Effects and accessibility

- Everything that moves keeps still when the visitor has asked for reduced motion. The logo row then becomes a plain list.
- Smooth scrolling (Lenis) also turns off under reduced motion.
- Every hover style is inside a `(hover: hover) and (pointer: fine)` media query, so phones never get stuck hover states.
- Colours were checked against WCAG AA with the contrast formula. If you change a colour in `:root`,
  check it again, for example with the WebAIM contrast checker.

## License

The code is under the [MIT License](LICENSE). These files are not covered by it:

- **Landscape photos** (`smoke`, `ridges` and `desolation` in `public/img/`): CC BY-SA 4.0, by the photographers credited in the site's footer.
- **Background song** (`public/background-song.mp3`): belongs to its copyright owners.
- **Company logos** (`public/logos/` and the tech stack row): trademarks of their owners.
- **My photo, resume and project screenshots**: please don't reuse them.
