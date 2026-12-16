# Mozy IT website

The website for Mozy Information Technology (Pty) Ltd, Phuthaditjhaba. Built with React and Vite, hosted on Netlify.

## Run it

```
npm install
npm run dev      # local site that updates as you edit
npm run build    # finished site in build/
npm run preview  # view the finished site
```

Needs Node 22 or newer.

## Change things

- **Services, contact details and page titles:** `src/content.js`
- **Colours, fonts and layout:** `src/styles.css`
- **Pages:** `src/pages/`
- **Images:** `public/images/`

## Deploy

Netlify builds the site with the settings in `netlify.toml`. Each page is saved as its own HTML file by
`scripts/prerender.js`, which also writes `sitemap.xml` and `robots.txt` using the site address set in Netlify.

Contact form messages go to Formspree (`formEndpoint` in `src/content.js`).
