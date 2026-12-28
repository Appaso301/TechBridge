const fs = require('node:fs');
const path = require('node:path');

const origin = 'https://www.infosworld.com';
const projectRoot = path.resolve(__dirname, '..');
const courseServicePath = path.join(projectRoot, 'src', 'app', 'services', 'course.service.ts');
const courseService = fs.readFileSync(courseServicePath, 'utf8');
const courseIds = [...courseService.matchAll(/\bid\s*:\s*'([^']+)'/g)].map(match => match[1]);
const angularConfig = JSON.parse(fs.readFileSync(path.join(projectRoot, 'angular.json'), 'utf8'));
const prerenderRoutes = angularConfig.projects.InfosWorld.architect.prerender.options.routes;

if (courseIds.length === 0 || new Set(courseIds).size !== courseIds.length) {
  throw new Error('Could not extract a unique set of course IDs for sitemap generation.');
}

const publicRoutes = [
  '/',
  '/about',
  '/services',
  '/training',
  ...courseIds.map(id => `/training/${id}`),
  '/internships',
  '/why-choose-us',
  '/register',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions'
];

const unrenderedRoutes = publicRoutes.filter(route => !prerenderRoutes.includes(route));
if (unrenderedRoutes.length > 0) {
  throw new Error(`Public routes missing from the prerender list: ${unrenderedRoutes.join(', ')}`);
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...publicRoutes.map(route => `  <url><loc>${origin}${route === '/' ? '/' : route}</loc></url>`),
  '</urlset>',
  ''
].join('\n');

fs.writeFileSync(path.join(projectRoot, 'src', 'sitemap.xml'), xml);
console.log(`Generated sitemap.xml with ${publicRoutes.length} public URLs.`);
