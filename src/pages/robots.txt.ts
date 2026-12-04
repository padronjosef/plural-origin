import type { APIRoute } from 'astro';
import { sitePath } from '../utils/site-path';

export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(sitePath('/sitemap.xml'), site);
  return new Response(['User-agent: *', 'Allow: /', 'Sitemap: ' + sitemap.href, ''].join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
};
