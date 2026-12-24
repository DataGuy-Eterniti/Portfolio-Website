# Elijah Adeniji: personal site

Live at [elijahdataguy.netlify.app](https://elijahdataguy.netlify.app/).

Source for the personal research and engineering site of **Adeniji Elijah Adetomiwa** (Eterniti), AI engineer and computational biochemist.

It is a static site produced by a small Node script. There is no framework, no runtime dependency, no tracking and no third-party request.

## Run it

Requires Node 22 or newer.

```powershell
npm start              # build, then preview at http://localhost:4173
npm test               # build and run the static checks
npm install            # once, to fetch axe-core for the browser checks
npm run test:browser   # layout, accessibility and behaviour in Edge or Chrome
```

## Layout

| Path | Contents |
|---|---|
| `content/` | All text and data: profile, research, projects, case studies |
| `src/` | Page templates and the stylesheet |
| `public/` | Files copied as they are: images, font, CV, scripts |
| `scripts/` | Build, preview server and browser checks |
| `tests/` | Links, metadata, data consistency, privacy and size checks |
| `docs/CONTENT_SOURCES.md` | Where each published claim comes from |
| `archive/` | The first version of this site and original certificates. Not published. |

## Update content

- **Add a project:** add an entry to `content/projects.mjs`. It appears in the work index and its filters.
- **Add a case study:** create `content/case-studies/<slug>.mjs` and set `page: true` on the project. Limits and sources are required; the tests enforce both.
- **Add a certificate:** save a WebP copy to `public/img/certificates/` and list it in `content/profile.mjs`. Keep originals in `CERTIFIED/`, which Git ignores because it also holds private letters.
- **Add a video:** put a compressed MP4 in `public/video/` and set `video` on the case study. Each video must stay under 5 MB and all of them under 24 MB. Visitors download a video only when they press play.
- **Replace the CV:** overwrite `public/cv/Elijah-Adeniji-CV.pdf`. Check it for phone numbers and referee details first.
- **Change what Eterniti says:** edit `content/assistant.mjs`. The assistant also reads projects, case studies, research and the profile, so it updates with them. AI replies need a free Groq key saved in Netlify as `GROQ_API_KEY` (mark it secret, never commit it). Without the key it gives its built-in answers.
- **Record the source** of any new figure or claim in `docs/CONTENT_SOURCES.md`.

## Release

`dist/` is the complete site and can be served by any static host. Set the final address when building, so canonical links, the sitemap and social previews are included:

```powershell
$env:SITE_URL = "https://your-domain.example/"; npm run build
```

## Credits

Designed, directed and owned by Adeniji Elijah Adetomiwa. AI assistance: Claude Code was used as a development tool.

Typefaces: Big Shoulders Display, Instrument Serif and Inter, SIL Open Font License (`public/fonts/OFL.txt`).

## Design

Forest greens built around one bright green (`#76b900`). Big Shoulders Display carries the headings, Instrument Serif the italic lines and Inter the text; all three are self-hosted under the SIL Open Font License.

The dark theme is the default; the switch is in the footer. The toolkit, project pile and research carousel on the home page are ordinary lists in the HTML. `public/js/motion.js` animates them, with pause buttons, and leaves the lists still for visitors who ask for reduced motion.
