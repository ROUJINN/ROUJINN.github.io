#!/usr/bin/env node
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { marked } from 'marked';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sourcePath = path.join(root, 'hobbies.md');
const outputPath = path.join(root, 'hobbies.html');

const markdown = await readFile(sourcePath, 'utf8');
const body = marked.parse(markdown, { gfm: true }).trimEnd();

const heading = markdown.match(/^#\s+(.+)$/m);
const title = (heading ? heading[1].replace(/[*_`]/g, '').trim() : 'Hobbies')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;');

const timeZone = 'Asia/Shanghai';
const buildTime = new Date();
const isoDate = buildTime.toLocaleDateString('en-CA', { timeZone });
const displayDate = buildTime.toLocaleDateString('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone,
});

const html = `<!DOCTYPE html>
<html lang="zh">

<head>
  <meta charset="UTF-8">
  <title>${title}</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="stylesheet.css">
</head>

<body>
  <!-- 由 hobbies.md 生成，请勿直接修改此文件；改完 Markdown 后运行 npm run build -->
  <main class="site-shell hobbies">
${body}
    <footer>
      <p>Last updated: <time id="last-updated" datetime="${isoDate}">${displayDate}</time></p>
    </footer>
  </main>
  <script>
    if (location.protocol === 'https:' || location.protocol === 'http:') {
      const lastModified = new Date(document.lastModified);
      if (!Number.isNaN(lastModified.getTime())) {
        const lastUpdated = document.getElementById('last-updated');
        lastUpdated.dateTime = lastModified.toISOString();
        lastUpdated.textContent = lastModified.toLocaleDateString('en-US', {
          year: 'numeric', month: 'long', day: 'numeric', timeZone: 'Asia/Shanghai'
        });
      }
    }
  </script>
</body>

</html>
`;

await writeFile(outputPath, html, 'utf8');
console.log(`Generated hobbies.html from hobbies.md (${body.length} chars of HTML)`);
