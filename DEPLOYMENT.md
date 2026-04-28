# Deployment Instructions

You have successfully converted your Vite + React application to use Static Site Generation (SSG). This architecture drastically improves SEO because crawlers receive fully rendered HTML pages with optimized meta tags and structured data right on the first request.

## Build Scripts

To build your SSG site locally or on a deployment server, run the following command:

```bash
npm run ssg
```

**What this does under the hood:**
1. `npm run build`: Compiles the standard client-side React app into `dist/client`.
2. `npm run build:server`: Compiles the server-side entry point into `dist/server`.
3. `node scripts/ssg.js`: Our custom script that uses the server-side code to render each page (Home, About, Services, Blog) into its own dedicated `index.html` file inside `dist/client`. It also generates your `sitemap.xml` and `robots.txt`!

---

## Deploying to Netlify

1. Connect your repository to Netlify.
2. Configure the build settings:
   - **Build command:** `npm run ssg`
   - **Publish directory:** `dist/client`
3. **Handling 404s (Client-side routing fallback):**
   Even though you have static HTML for known routes, you might still want dynamic client-side routes to fallback to `index.html`. In the root of your `public` folder, create a `_redirects` file with the following content:
   ```
   /*    /index.html   200
   ```
   *Note: Because our SSG script generates real HTML files (like `/about/index.html`), Netlify will correctly serve those first. If a route doesn't exist statically, it falls back to the client-side router.*

## Deploying to Vercel

1. Connect your repository to Vercel.
2. Vercel usually auto-detects Vite. Override the settings if needed:
   - **Build Command:** `npm run ssg`
   - **Output Directory:** `dist/client`
3. **Handling 404s (Client-side routing fallback):**
   Create a `vercel.json` in the root of your project:
   ```json
   {
     "rewrites": [
       { "source": "/(.*)", "destination": "/index.html" }
     ]
   }
   ```
   *Note: Just like Netlify, Vercel will serve the statically generated `index.html` files first for your SEO-critical pages, and only fallback to the rewrite for missing ones.*
