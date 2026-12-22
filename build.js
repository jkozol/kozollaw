// Combines content/*.json with src/index.html and writes the finished site to dist/.
// If something is missing or invalid it stops, and the live site stays as it was.
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import nunjucks from 'nunjucks';

const root = import.meta.dirname;
const dist = path.join(root, 'dist');

function checkFilledIn(value, where) {
  if (value === null || value === undefined || (typeof value === 'string' && !value.trim())) {
    throw new Error(`${where} is empty`);
  }
  if (typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) checkFilledIn(child, `${where} > ${key}`);
  }
}

function loadContent() {
  const content = {};
  for (const file of readdirSync(path.join(root, 'content')).filter((name) => name.endsWith('.json'))) {
    const name = path.basename(file, '.json');
    content[name] = JSON.parse(readFileSync(path.join(root, 'content', file), 'utf8'));
    checkFilledIn(content[name], `content/${file}`);
  }
  if (!/^https:\/\//.test(content.about.linkedin)) {
    throw new Error('content/about.json > linkedin must start with https://');
  }
  return content;
}

const templates = new nunjucks.Environment(new nunjucks.FileSystemLoader(path.join(root, 'src')), {
  autoescape: true,
  throwOnUndefined: true,
});

// A blank line starts a new paragraph
templates.addFilter('paragraphs', (text) => text.trim().split(/\s*\n\s*\n\s*/));
templates.addFilter('lines', (text) => text.trim().split(/\s*\n\s*/));

templates.addFilter('tel', (phone) => {
  const digits = phone.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
  if (digits.length !== 10) throw new Error(`"${phone}" is not a 10-digit phone number`);
  return `tel:+1${digits}`;
});

templates.addFilter('image', (url) => {
  const file = url.replace(/^\//, '');
  if (!file.startsWith('images/') || !existsSync(path.join(root, file))) {
    throw new Error(`Photo not found: ${url}`);
  }
  return file;
});

const page = templates.render('index.html', { ...loadContent(), year: new Date().getFullYear() });

rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
writeFileSync(path.join(dist, 'index.html'), page);
for (const file of ['styles.css', 'script.js']) cpSync(path.join(root, 'src', file), path.join(dist, file));
cpSync(path.join(root, 'images'), path.join(dist, 'images'), { recursive: true });
console.log('Built dist/');
