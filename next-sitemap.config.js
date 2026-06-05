/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: 'https://fixarlukas.se',
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ['/api/*'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: '/api/' },
    ],
  },
  transform: async (config, path) => {
    // Startsida
    if (path === '/') {
      return { loc: path, priority: 1.0, changefreq: 'weekly', lastmod: new Date().toISOString() }
    }
    // Tjänster-index + tjänstesidor
    if (path === '/tjanster' || ['/tradgardsarbete', '/fonsterputs', '/gravstensrengoring'].includes(path)) {
      return { loc: path, priority: 0.9, changefreq: 'weekly', lastmod: new Date().toISOString() }
    }
    // Om mig + Kontakt
    if (path === '/om-mig' || path === '/kontakt') {
      return { loc: path, priority: 0.8, changefreq: 'monthly', lastmod: new Date().toISOString() }
    }
    // Övriga sidor — standardvärden
    return { loc: path, priority: 0.7, changefreq: 'monthly', lastmod: new Date().toISOString() }
  },
}
