import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const distDir = join(root, 'dist');
const assetsDir = join(distDir, 'assets');
const outFile = join(root, 'de-prep-hub.html');

let html = readFileSync(join(distDir, 'index.html'), 'utf8');
const assets = readdirSync(assetsDir);
const cssFile = assets.find((f) => f.endsWith('.css'));
const jsFile = assets.find((f) => f.endsWith('.js'));

if (!cssFile || !jsFile) {
  throw new Error(`Expected .css and .js in ${assetsDir}, found: ${assets.join(', ')}`);
}

const css = readFileSync(join(assetsDir, cssFile), 'utf8');
// Prevent accidental </script> termination inside the inlined bundle
const js = readFileSync(join(assetsDir, jsFile), 'utf8').replaceAll('</script', '<\\/script');

// Replace external stylesheet link with inline <style>
html = html.replace(
  /<link\s+rel="stylesheet"[^>]*href="[^"]*\.css"[^>]*\/?>/i,
  () => `<style>\n${css}\n</style>`
);

// Remove external module script from <head> and inline classic <script> after #root
html = html.replace(/<script\s+type="module"[^>]*src="[^"]*\.js"[^>]*><\/script>\s*/i, '');
html = html.replace(
  '</body>',
  () => `  <script>\n${js}\n  </script>\n  </body>`
);

writeFileSync(outFile, html, 'utf8');
console.log(`Built standalone offline app: ${outFile} (${(html.length / 1024).toFixed(1)} KB)`);
