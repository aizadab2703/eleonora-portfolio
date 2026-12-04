# Eleonora Berdibekova — Portfolio

A responsive React portfolio (Vite + Lucide icons + plain CSS).

## Run it
```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in /dist (deploy to Vercel, Netlify or GitHub Pages)
```

## Edit content
All text lives in **`src/data/content.js`**:

- `content.ru` — Russian text (the default language)
- `content.en` — English text (shown when visitors press **EN** in the menu)
- `shared` — email, LinkedIn, GitHub and CV links used by both languages

When you change something, update it in both `ru` and `en`.
To make English the default, set `DEFAULT_LANG = 'en'`. The visitor's choice is remembered in their browser.

| What | Where |
|---|---|
| CV download | `shared.cvUrl` → file in `/public` (currently `Eleonora_Berdibekova_CV.pdf`) |
| GitHub link | `shared.github` — GitHub icons appear automatically once filled in |
| Live demo / source links | `projectMeta` near the top of `content.js` |

Colours (deep plum, magenta, violet, peach, mint, gold) are set at the top of `src/styles/global.css`.

## Structure
```
src/
  data/content.js        ← all editable content (RU + EN)
  i18n.jsx               ← language switch (RU / EN)
  components/            ← Navbar, Hero, About, Skills, Projects,
                           Experience, Education, Contact (+Footer), ui
  hooks/useReveal.js     ← scroll animations, active-section tracking, smooth scroll
  styles/global.css      ← design tokens (colors, fonts) at the top
```

The contact form opens the visitor's email app with the message pre-filled (no server needed).
To receive messages directly, connect a service like Formspree or EmailJS in `Contact.jsx`.
