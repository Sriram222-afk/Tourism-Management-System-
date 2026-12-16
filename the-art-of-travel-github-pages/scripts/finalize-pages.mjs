import { writeFileSync } from 'node:fs';
const rawBase = process.env['PAGES_BASE_PATH'] || '/';
const base = rawBase.endsWith('/') ? rawBase : rawBase + '/';
// A static 404 document sends a deep link to index.html, preserving queries and auth fragments.
writeFileSync('dist/404.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>The Art of Travel</title><script>
const base = ${JSON.stringify(base)};
const target = location.pathname + location.search + location.hash;
location.replace(base + '?__pages_path=' + encodeURIComponent(target));
</script></head><body><p>Opening The Art of Travel…</p></body></html>`);
writeFileSync('dist/.nojekyll', '');
