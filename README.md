# Akmal Arif · portfolio

A one-page portfolio with a page per project, built with Vite + React, Motion and Lenis.
Design direction: "Analyst's casebook" (light, warm, editorial).
Two marking colours, set at the top of `src/styles.css`: highlighter yellow (`--mark`) marks phrases,
and cobalt (`--cobalt`) is the pen: footnotes, labels, stamps and status.

## Run it

You need Node.js (LTS). Then, in this folder:

```bash
npm install      # once, downloads the libraries into node_modules/
npm run dev      # starts a local server at http://localhost:5173 with live reload
npm run build    # makes the production site in dist/
npm run preview  # serves dist/ locally, to check the build before deploying
```

## Edit the words: `src/data.js`

Every piece of text on the site lives in `src/data.js`. You never need to open a component to change content.

- **An empty string `''` means "not set".** The site hides whatever is empty.
- **Avoid em dashes (—)** in visible text. Use a comma, colon or "to".

### What you can change

| You want to… | Edit this in `data.js` |
| --- | --- |
| Change the status badge | `hero.status` |
| Change the intro paragraph or its evidence notes | `hero.intro`. Plain strings are normal text. `{ claim, note }` makes a numbered claim with a margin note. `{ mark }` gets the yellow highlighter. |
| Change a section heading | `sections.work.heading` etc. `mark` is the phrase inside the heading that gets highlighted. |
| Edit a project | the matching object in `projects` |
| Add a project | copy a whole `{ ... }` block in `projects`, give it a new unique `id`. Every project gets a card and a page; `featured: true` also lists it in the Work menu. |
| Change the moving "Tech stack" row | `techStack`. By default it's built from your projects' `stack` lists, so it only shows tools you used. Replace it with your own array if you prefer, and update `sections.stack.lede`. |
| Add a certification or course | add an object to `credentials`, with `kind: 'certification'` or `kind: 'course'` |
| Add a verify link to a credential | set its `verify: 'https://...'`. A "Show credential ↗" button appears. |
| Change a credential's date | set its `date: 'Mon YYYY'` |
| Hide a repo from the GitHub section | add its name to `githubSection.exclude` |

### Project fields

```js
{
  id: 'mailshield',          // used in the URL: #case-mailshield (letters, numbers, dashes)
  label: 'Final-year project',
  title: 'MailShield AI',
  short: 'One line.',
  stack: ['Python', ...],    // the card shows the first 4, the project page shows all
  role: '...', when: '...', status: '...',
  live: '',                  // set a URL → "Live site ↗" button on the card and project page
  repo: '',                  // set a URL → "Code on GitHub" button on the project page
  image: '',                 // set a path → screenshot replaces the drawn illustration
  imageAlt: '',              // describe the screenshot for screen readers
  illustration: 'mailshield',// which drawn illustration to show when there is no image
  story: [['Heading', 'Text'], ...],
}
```

## Add screenshots

1. Put the image in `public/shots/`, e.g. `public/shots/mailshield.png`.
   Anything in `public/` is served from the site root, so its path becomes `/shots/mailshield.png`.
2. In `data.js`, set the project's `image: '/shots/mailshield.png'`.
3. Set `imageAlt` to a short description of what the screenshot shows.

Use a **4:3** image if you can (for example 1600 × 1200). Cards crop to 4:3, and the project page uses 16:10.
Keep images under about 400 KB: export as `.webp` or a compressed `.png`.

## Logos

Stack chips, credentials, buttons and GitHub languages show logos automatically,
matched by the name you write in `data.js` (e.g. `'PostgreSQL'`). They come from
[Simple Icons](https://simpleicons.org) (CC0), in each brand's own colour; see `src/logos.js`.

Wazuh, Suricata, AbuseIPDB, Nmap, sqlmap and PRTG use official logo files in `public/logos/`.
**NLTK, LIME and SHAP** have no logo yet, so they show a small dashed letter placeholder
instead of an invented logo. To add a real one:

1. Save the official logo (SVG or PNG with a transparent background) in `public/logos/`, e.g. `public/logos/shap.png`.
2. In `src/logos.js`, add it to `FILES`:  `shap: { src: '/logos/shap.png', ratio: 1 },`
   (`ratio` is width ÷ height. Add `wordmark: true` if the logo is the name written out, like Wazuh's.)

For a credential, the `logo` field in `data.js` picks the company logo shown beside it.

## The footer bridge

The Penang Bridge at sunset, at the bottom of every page, is plain text made from a photo.
The dark silhouette (towers, deck, piers, boat) became dense characters (`@ % # * + = - : .`),
darker streaks on the sea became `-` and `~` ripples, and the stay cables were drawn in as
`/` and `\` fans from each tower to the deck. A broken, rippled reflection of the bridge sits
on the sea. Each row is tinted from cool grey in the sky to sunset amber at the waterline
(`bridgeHorizon` is that row; the colours are in `.bridge-row` in `styles.css`), with a faint
warm haze behind the towers and soft fades at the edges.

When the footer scrolls into view, a few cable characters twinkle slowly for about
15 seconds and then rest (no twinkle for visitors who prefer reduced motion).
Screen readers skip the drawing.

The text lives in `src/footerArt.js` (`bridgeRows`). To use a different drawing,
replace `bridgeRows` with your own lines of text.

## The songs

The music button in the menu opens a list of songs, played by YouTube. To add or change one, open it on YouTube, choose Share → Copy, and paste the link into `songs` in `data.js`. `songVolume` sets how loud songs start. An empty list hides the button.

YouTube requires its video to stay visible while it plays, so closing the list pauses the song.

## Update your resume

Your PDF is at **`public/resume.pdf`**. To update it, replace that file and keep the same name.

The menu's "Resume" link opens it in a new tab. To hide the link, set `person.resume` to `''` in `data.js`: the menu then shows "Resume (soon)" as plain text.

## The GitHub plane

The plane in the GitHub section shoots your real contribution squares. They come from the snake drawing
that your profile repo (`akmalmahazan/akmalmahazan`) publishes every day, so keep its "Generate snake animation"
action running. The address is `githubSection.contributions` in `data.js`; the game is in `src/lib/shooter.js`.

## Change your photo

Replace `public/akmal.webp` (a 4:5 portrait, 960 × 1200). Set `person.photo` to `''` in `data.js` to hide it.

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
  footerArt.js         the footer drawing, as text
  styles.css           all styles (CSS variables at the top)
  App.jsx              chooses home or project page from the URL hash; handles scrolling between pages
  main.jsx             starts React
  lib/
    router.js          tiny hash router (#case-<id> → project page)
    scroll.js          Lenis smooth scrolling + "scroll to section with nav offset"
    media.js           hooks for media queries (mouse vs touch, reduced motion)
  components/
    Nav.jsx            sticky nav, Work dropdown, mobile menu, resume link
    Hero.jsx           name, claims with margin notes, reading lamp
    Work.jsx           project cards with tilt
    Illustrations.jsx  drawn previews + screenshot fallback logic
    ProjectPage.jsx    one project's page
    Credentials.jsx    certifications and courses
    ContributionGame.jsx  the plane shooting your GitHub squares
    GitHub.jsx         live repos from the GitHub API (cached 10 min)
    Contact.jsx        contact section, copy button, footer clock
    BridgeArt.jsx      the text drawing of the Penang Bridge in the footer
    Songs.jsx          the music button, song list and volume
    Magnetic.jsx       spring "magnetic" button
    Cursor.jsx         custom cursor (dot + ring)
    BackToTop.jsx      round button with scroll progress ring
    Mark.jsx           highlighter stroke on scroll
    Reveal.jsx         rise-and-fade on scroll
```

### Effects and accessibility

- The magnetic buttons, card tilt, custom cursor and reading lamp only run for a real mouse
  (`(hover: hover) and (pointer: fine)`), and never when the visitor has asked for reduced motion.
- Smooth scrolling (Lenis) also turns off under reduced motion.
- Every hover style is inside a `(hover: hover) and (pointer: fine)` media query, so phones never get stuck hover states.
- Colours were checked against WCAG AA with the contrast formula. If you change a colour in `:root`,
  check it again, for example with the WebAIM contrast checker.
