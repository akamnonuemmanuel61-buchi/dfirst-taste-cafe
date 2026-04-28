import fs from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// The paths are relative to where this script is run (project root)
const resolve = (p) => path.resolve(__dirname, '../', p);

const routesToPrerender = [
  '/',
  '/about',
  '/services',
  '/blog',
  '/blog/post-1'
];

async function generateSSG() {
  const template = fs.readFileSync(resolve('dist/client/index.html'), 'utf-8');
  
  // Ensure the entry-server is built before running this script
  const serverEntryPath = resolve('dist/server/entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);

  for (const url of routesToPrerender) {
    const { html: appHtml, helmet } = render(url);

    let finalHtml = template.replace(`<!--app-html-->`, appHtml);

    // Inject helmet metadata
    if (helmet) {
      const helmetData = `
        ${helmet.title.toString()}
        ${helmet.meta.toString()}
        ${helmet.link.toString()}
        ${helmet.script.toString()}
      `;
      finalHtml = finalHtml.replace(`<!--helmet-data-->`, helmetData);
    }

    // Determine the path to save
    const filePath = url === '/' ? 'index.html' : `${url}/index.html`;
    const fullPath = resolve(`dist/client/${filePath}`);

    // Create directories if they don't exist
    const dir = path.dirname(fullPath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    fs.writeFileSync(fullPath, finalHtml);
    console.log(`Pre-rendered ${filePath}`);
  }

  // Generate sitemap.xml
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${routesToPrerender.map(url => `
  <url>
    <loc>https://dfirst-taste-cafe.com${url}</loc>
    <changefreq>weekly</changefreq>
    <priority>${url === '/' ? '1.0' : '0.8'}</priority>
  </url>`).join('')}
</urlset>`;

  fs.writeFileSync(resolve('dist/client/sitemap.xml'), sitemap);
  console.log(`Generated sitemap.xml`);

  // Generate robots.txt
  const robots = `User-agent: *
Allow: /
Sitemap: https://dfirst-taste-cafe.com/sitemap.xml`;
  
  fs.writeFileSync(resolve('dist/client/robots.txt'), robots);
  console.log(`Generated robots.txt`);
}

generateSSG().catch(e => {
  console.error("SSG Error:", e);
  process.exit(1);
});
