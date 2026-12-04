import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { preview } from 'astro';

const exec = promisify(execFile);
const cli = fileURLToPath(new URL('../node_modules/lighthouse/cli/index.js', import.meta.url));
const categories = ['performance', 'accessibility', 'best-practices', 'seo'];
const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const paths = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]).pathname);
if (paths.length === 0) throw new Error('El sitemap de producción está vacío.');
paths.splice(1, 0, '/#products');

const reports = 'reports/lighthouse';
await mkdir(reports, { recursive: true });
const server = await preview({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'warn' });
const rows = [];
try {
  for (const path of paths) {
    for (const profile of ['mobile', 'desktop']) {
      const name = (path.replace(/[^a-z0-9-]+/g, '-').replace(/^-|-$/g, '') || 'inicio') + '-' + profile;
      const output = reports + '/' + name;
      const args = [
        cli, 'http://127.0.0.1:' + server.port + path,
        '--quiet', '--chrome-flags=--headless --disable-dev-shm-usage',
        '--only-categories=' + categories.join(','),
        '--output=json', '--output=html', '--output-path=' + output
      ];
      if (profile === 'desktop') args.push('--preset=desktop');
      await exec(process.execPath, args);
      const result = JSON.parse(await readFile(output + '.report.json', 'utf8'));
      if (result.runtimeError) throw new Error(result.runtimeError.message);
      const scores = Object.fromEntries(categories.map(key => [key, Math.round(result.categories[key].score * 100)]));
      rows.push({ path, profile, ...scores, measured: result.fetchTime, lighthouse: result.lighthouseVersion, report: name + '.report.html' });
      console.log(profile.padEnd(8), path.padEnd(38), Object.values(scores).join(' / '));
    }
  }
} finally {
  await server.stop();
  await writeFile(reports + '/resumen.json', JSON.stringify(rows, null, 2) + '\n');
}

if (rows.some(row => categories.some(key => row[key] !== 100))) {
  console.error('Hay puntuaciones inferiores a 100. Consulta reports/lighthouse/resumen.json.');
  process.exitCode = 1;
}
