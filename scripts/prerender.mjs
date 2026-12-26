import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const ssrOutDir = path.join(rootDir, 'dist-ssr');
const distIndexPath = path.join(rootDir, 'dist', 'index.html');

async function prerender() {
  await build({
    root: rootDir,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: 'dist-ssr',
      emptyOutDir: true,
    },
    ssr: {
      noExternal: ['recharts', 'framer-motion', 'lucide-react'],
    },
  });

  const serverEntryPath = path.join(ssrOutDir, 'entry-server.js');
  const { render } = await import(pathToFileURL(serverEntryPath).href);
  const appHtml = render();

  if (!appHtml || typeof appHtml !== 'string' || !appHtml.includes('<main')) {
    throw new Error('Prerendered HTML is empty or missing <main> content.');
  }

  const template = await readFile(distIndexPath, 'utf-8');
  const rootMarker = '<div id="root"></div>';
  if (!template.includes(rootMarker)) {
    throw new Error(`Could not find ${rootMarker} in ${distIndexPath}`);
  }

  const nextHtml = template.replace(rootMarker, `<div id="root">${appHtml}</div>`);
  await writeFile(distIndexPath, nextHtml, 'utf-8');
  await rm(ssrOutDir, { recursive: true, force: true });

  const headingCount = (appHtml.match(/<h[1-4]\b/g) ?? []).length;
  console.log(
    `[prerender] Injected ${appHtml.length.toLocaleString()} chars (${headingCount} headings) into dist/index.html`,
  );
}

prerender().catch((err) => {
  console.error('[prerender] Failed:', err);
  process.exit(1);
});
