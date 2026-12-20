# Ameya Parab: Portfolio

Static, mobile-responsive portfolio site (HTML, CSS, JavaScript). No build step.

## Structure
- `index.html`: page markup (About, Skills, Projects, Experience, Contact)
- `css/style.css`: theme and layout (four switchable themes: Royal Midnight (default), Quiet Executive, Slate and Sage, Ivory and Ink; the choice is remembered)
- `js/data.js`: ALL content (summary, skills, 56 projects, experience, contact). Edit this file to update the site.
- `js/app.js`: renders the content, project search and filter, mobile menu
- `js/fx.js`: visual effects (neural-network background, cursor-reactive glass, 3D tilt, typing line, theme switcher)
- `vercel.json`: clean URLs, security and cache headers

## Preview locally
Open `index.html` in a browser, or run `npx serve .`

## Deploy on Vercel
**Option 1: GitHub (recommended)**
1. Create a GitHub repository and push this folder to it.
2. On vercel.com choose Add New, then Project, and import the repository.
3. Framework Preset: Other. Build Command: leave empty. Output Directory: leave empty (project root). Click Deploy.

**Option 2: Vercel CLI**
```
npm i -g vercel
cd ameya-portfolio
vercel --prod
```
Each later change pushed to GitHub (or `vercel --prod`) redeploys automatically.
