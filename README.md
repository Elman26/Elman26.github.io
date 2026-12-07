# Elman Abasov — Personal Portfolio

A static, editorial-style portfolio for Elman Abasov, a first-year Mathematics
student at ADA University. The site introduces Elman's educational journey,
interests in mathematics and technology, and three university project spaces.
Personal biography and project details are intentionally marked as placeholders.
The supplied profile portrait and one image for each project are included.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

The site has no build step, framework, backend, or package dependencies.
Google Fonts are requested for Space Grotesk, Inter, and DM Mono; local
system-font fallbacks are provided.

## Website structure

```text
.
├── index.html          # Home
├── about.html          # Five-chapter interactive journey
├── projects.html       # University project placeholders
├── images/
│   ├── Me.PNG
│   ├── Logic Gates.PNG
│   ├── Hour of AI.PNG
│   └── Robotics.PNG
├── css/
│   ├── style.css       # Shared design system, navigation, and footer
│   ├── about.css       # About page and journey layouts
│   └── projects.css    # Projects page layouts
└── js/
    ├── main.js         # Responsive navigation and current year
    └── about.js        # Chapter navigation, progress, and timeline reveal
```

## Run locally

Open `index.html` in a browser. For local HTTP preview, run a static file server
from the project root, for example:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`. No install or build command is required.

## GitHub Pages deployment

This site uses document-relative links and root-level `index.html`, so its pages
and assets work from a GitHub Pages repository subdirectory.

1. Create or choose the public GitHub repository for this project.
2. Push the reviewed site files to the repository's `main` branch.
3. Open **Settings → Pages** in that repository.
4. Under **Build and deployment**, choose **Deploy from a branch**, select
   `main` and `/(root)`, then save.
5. Wait for the Pages deployment to finish and open its published URL.

The confirmed repository is `Elman26.github.io`. GitHub Pages will use the
user-site URL below after Pages is enabled and a deployment succeeds:

- Website: `https://elman26.github.io/` (pending deployment)
- Public repository: <https://github.com/Elman26/Elman26.github.io>

## Completing the placeholders

- Add Elman's own background and future goals on the About page.
- For each project, provide its description, objectives, technologies,
  contribution, and any optional external link. One supplied image is shown
  for each project; add more photographs if needed.
- Avoid adding unverified biographical details, achievements, results, or
  experience claims.

## SITE 1101 submission checklist

- [ ] Publish the static website on GitHub Pages.
- [ ] Add the final website URL and public repository URL above.
- [ ] Export the complete AI development conversation to Markdown and submit
  that original transcript. Do not replace it with a summary or reconstruct
  missing conversation history.

The conversation export is a separate submission deliverable and is not
included in this README.
