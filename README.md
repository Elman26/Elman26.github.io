# Elman Abasov — Personal Portfolio

A static portfolio for Elman Abasov, a Mathematics student at ADA University.
It includes a minimal home page, an interactive single-screen campus adventure
on the About page, and three university projects with supplied images and video
links. The About adventure presents Elman's supplied education, skills,
languages, hobbies, and future goals.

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
├── about.html          # Playable campus adventure
├── projects.html       # University project descriptions and video links
├── images/
│   ├── Me.PNG
│   ├── Logic Gates.PNG
│   ├── Hour of AI.PNG
│   └── Robotics.PNG
├── css/
│   ├── style.css       # Shared design system, navigation, and footer
│   ├── about.css       # Campus game scene, responsive layout, and animation
│   └── projects.css    # Projects page layouts
└── js/
    ├── main.js         # Responsive navigation and current year
    ├── stalls.js       # Verified personal facts and explicit placeholders
    ├── character.js    # Character movement and stall auto-walking
    ├── interactions.js # Keyboard, pointer, touch, and stall-card behavior
    └── game.js         # Animation loop, camera, and exploration progress
```

## Run locally

Open `index.html` in a browser. The site uses local files only for its images
and game artwork; the About page's game also works offline. For local HTTP
preview, run a static file server from the project root, for example:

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

## Personal information

- About-page content is organized by stall in `js/stalls.js`.
- Contact details that have not been supplied remain placeholders. Add only
  personal information that has been verified.
- Replace any remaining project content placeholders only with verified
  descriptions and materials.

## SITE 1101 submission checklist

- [ ] Publish the static website on GitHub Pages.
- [ ] Add the final website URL and public repository URL above.
- [ ] Export the complete AI development conversation to Markdown and submit
  that original transcript. Do not replace it with a summary or reconstruct
  missing conversation history.

The conversation export is a separate submission deliverable and is not
included in this README.
