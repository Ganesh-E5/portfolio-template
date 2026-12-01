# Developer Portfolio Template

A clean, responsive portfolio built with **React**, **Vite** and **Tailwind CSS**. You only edit a few JSON files to make it yours. No need to touch the layout code.

**[Live demo](https://ganesh-choudary.vercel.app/)**

If this helped you, a star on the repo means a lot.

## Features

- Light and dark theme with a toggle (remembers your choice)
- Floating bottom navigation on mobile, top navigation on desktop
- Scroll animations and active section highlighting
- Skills shown as icon tiles (name on hover for desktop, always visible on mobile)
- All content lives in JSON files

## Quick start

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
# 1. Get the code (click "Use this template" on GitHub, or clone it)
git clone https://github.com/Ganesh-E5/portfolio-template.git
cd portfolio-template

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the local address shown in the terminal. Changes you save appear instantly.

## Make it yours

All your content is in `src/data/`:

| File | What it controls |
|---|---|
| `profile.json` | Name, role, location, headline, bio, photo, buttons, contact links, footer |
| `education.json` | Education cards |
| `projects.json` | Project cards |
| `skills.json` | Skill icons |

### `profile.json`

```json
{
  "name": "Your Name",
  "role": "Full Stack Developer",
  "location": "City, Country",
  "headline": "One line about what you do.",
  "bio": ["First paragraph.", "Second paragraph (optional)."],
  "avatar": "/images/profile.jpeg",
  "primaryButton": { "label": "View my work", "href": "#projects" },
  "resume": { "label": "Resume", "url": "https://drive.google.com/file/d/YOUR_FILE_ID/view" },
  "connectIntro": "A short line inviting people to contact you.",
  "contacts": [
    { "label": "you@email.com", "href": "mailto:you@email.com", "icon": "email" },
    { "label": "+00 00000 00000", "href": "tel:+000000000000", "icon": "phone" },
    { "label": "LinkedIn", "href": "https://linkedin.com/in/you", "icon": "linkedin", "iconOnlyMobile": true },
    { "label": "GitHub", "href": "https://github.com/you", "icon": "github", "iconOnlyMobile": true }
  ],
  "footer": "© 2026 Your Name",
  "favicon": "/favicon.svg"
}
```

- Remove `resume` or `primaryButton` to hide that button.
- `iconOnlyMobile: true` shows only the icon on phones (good for LinkedIn and GitHub).
- Use `https` links for anything external. `mailto:` and `tel:` work too.

**Resume link:** upload your PDF to Google Drive, set sharing to **Anyone with the link: Viewer**, copy the link and paste it into `url`.

### `education.json`

```json
[
  {
    "institution": "College name",
    "degree": "Your degree",
    "score": { "label": "CGPA", "value": "9.0" },
    "period": "2023 – 2027"
  }
]
```

Add one object per school. `score` is optional.

### `projects.json`

```json
[
  {
    "title": "Project name",
    "subtitle": "Short tagline",
    "description": "What it does and what you built.",
    "tech": ["React", "Node.js", "MongoDB"],
    "links": [
      { "label": "Live site", "href": "https://example.com" },
      { "label": "Source code", "href": "https://github.com/you/project" }
    ]
  }
]
```

`links` can hold any buttons you like (Live site, Demo video, Case study). Leave it out if there are none.

### `skills.json`

```json
[
  { "name": "React", "icon": "react", "color": "#61DAFB" },
  { "name": "Express.js", "icon": "express" }
]
```

- `icon` is a key from the list below.
- `color` is optional. Leave it out for icons that are black or white in their brand (they follow your theme text color).

**Available icon keys**

`python`, `javascript`, `react`, `reacthookform`, `tailwind`, `html`, `css`, `node`, `express`, `api`, `mongodb`, `mysql`, `git`, `github`, `postman`, `vscode`, `java`, `postgresql`, `typescript`, `nextjs`, `redux`, `firebase`, `figma`, `docker`

An unknown key shows a generic code icon instead of breaking the page.

**Adding a new icon**

1. Find it at [react-icons.github.io/react-icons](https://react-icons.github.io/react-icons) (the import name is shown when you click an icon).
2. In `src/App.jsx`, import it, for example `import { SiVercel } from "react-icons/si";`
3. Add one line to the `icons` object: `vercel: SiVercel,`
4. Use `"icon": "vercel"` in `skills.json`.

## Images

Put your images in `public/images/`:

| File | Used for |
|---|---|
| `profile.jpeg` | Your photo (path is set by `avatar` in `profile.json`) |
| `developer_activity.svg` | Intro illustration (wide screens only) |
| `education.svg` | Education section |
| `skills.svg` | Skills section |
| `email.svg` | Connect section |

Replace them with your own files using the same names. Free illustration sources: [undraw.co](https://undraw.co) and [storyset.com](https://storyset.com).

Also replace `public/favicon.svg` and add `public/` files you need.

## Theme and colors

Colors are CSS variables in `src/index.css` (your main CSS file). Change them once and the whole site updates:

```css
:root {
  --bg: #f6f7f2;        /* page background (light) */
  --bg-2: #ffffff;      /* cards */
  --text: #14201a;
  --muted: #5b6b62;
  --border: #d3dad3;
  --accent: #15803d;    /* main brand color */
  --on-accent: #ffffff; /* text on accent buttons */
}

.dark { /* same variables for dark mode */ }
```

Always change the accent in both the light and the `.dark` block, and check that text stays readable in both.

## Name font

The name in the navbar and intro uses its own font, set in `src/index.css`:

```css
--name-font: "Syne", system-ui, sans-serif;
```

The font is loaded in `index.html` through Google Fonts. To change it, update both the `family=` part of the link in `index.html` and this variable.

## Tab title, icon and description

Edit these in `index.html`:

```html
<title>Your Name | Your Role</title>
<meta name="description" content="A one-line description of you." />
```

The tab title is also set automatically from `name` and `role` in
`src/data/profile.json` after the page loads, so the tab stays in sync.
To change the tab icon, replace `public/favicon.svg` with your own image.

## Deploy

**Vercel or Netlify (easiest)**

1. Push your repo to GitHub.
2. Import the repo on [vercel.com](https://vercel.com) or [netlify.com](https://netlify.com).
3. Build command: `npm run build`. Output folder: `dist`.
4. Deploy. You get a live link you can put on your resume and LinkedIn.

**GitHub Pages**

Works too, but because the site is served from `/your-repo-name/`, you must set `base: "/your-repo-name/"` in `vite.config.js` and write image paths accordingly. If your repo is named `your-username.github.io`, no change is needed.

## Before you publish your own copy

- Replace every placeholder link (`yourusername`, `YOUR_FILE_ID`, `your-live-link`).
- Check that every image file referenced actually exists in `public/images/`.
- Look at the site on your phone and in both themes.
- Decide whether you really want your phone number and email public. They will be visible to everyone, including spam bots.

## Project structure

```
├── index.html
├── public/
│   ├── favicon.svg
│   └── images/
└── src/
    ├── App.jsx          # layout and icon list
    ├── main.jsx
    ├── index.css        # theme colors, font, animations
    └── data/
        ├── profile.json
        ├── education.json
        ├── projects.json
        └── skills.json
```

## License

MIT. Use it, change it, and share it. A link back is appreciated but not required.
