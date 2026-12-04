import type { APIRoute } from 'astro';
import { catalogs, catalogUrl } from '../data/catalogs';
import { sitePath } from '../utils/site-path';

export const GET: APIRoute = ({ site }) => {
  const urls = ['/', ...catalogs.map(catalogUrl)].map(path => '<url><loc>' + new URL(sitePath(path), site).href + '</loc></url>');
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.join('') + '</urlset>', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' }
  });
};
