// pasi.llc: Eleventy builds src/ into _site/, which a GitHub Action publishes to GitHub Pages. Static HTML and CSS only.
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export default function (config) {
  config.addPassthroughCopy({ 'src/assets': 'assets' });
  for (const file of ['CNAME', 'favicon.svg', 'apple-touch-icon.png', 'robots.txt']) config.addPassthroughCopy(`src/${file}`);
  // A strip of 60 look-back months from a compact pattern: "o" on file, "m" missing, "r" to review, "n" not due.
  config.addFilter('months', (pattern) => [...pattern].map((c) => ({ o: '', m: 'm', r: 'r', n: 'n' })[c] ?? ''));

  // Notes (#113 Phase 3): every Markdown file in src/notes is a post, newest first.
  config.addCollection('notes', (api) => api.getFilteredByGlob('src/notes/*.md').sort((a, b) => b.date - a.date));
  // Dates are written as plain days in front matter, so they're read and shown in UTC.
  config.addFilter('dateLong', (d) => `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`);
  config.addFilter('dateMonth', (d) => `${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCFullYear()}`);
  config.addFilter('dateDay', (d) => d.toISOString().slice(0, 10));
  config.addFilter('dateIso', (d) => d.toISOString());
  // Words in the rendered post at about 230 a minute, rounded up.
  config.addFilter('readingTime', (html) => Math.max(1, Math.ceil(String(html).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length / 230)));
  // Feeds are read away from the site, so links in a post's HTML must be absolute.
  config.addFilter('absoluteUrls', (html, base) => String(html).replace(/(href|src)="\/(?!\/)/g, `$1="${base}/`));

  return { dir: { input: 'src', includes: '_includes', data: '_data', output: '_site' }, templateFormats: ['njk', 'md'], htmlTemplateEngine: 'njk', markdownTemplateEngine: 'njk' };
}
