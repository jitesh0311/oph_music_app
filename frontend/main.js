const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();

const DIST_DIR = path.join(__dirname, 'dist');
const INDEX_HTML_PATH = path.resolve(DIST_DIR, 'index.html');
const BACKEND_URL = (
  process.env.BACKEND_URL ||
  process.env.VITE_API_URL ||
  'http://127.0.0.1:5000'
).replace(/\/+$/, '');

const ROBOTS_COM = `User-agent: *
Allow: /

Sitemap: https://ophcommunity.com/sitemap.xml
`;

const ROBOTS_ORG = `User-agent: *
Allow: /
Disallow: /auth/login
Disallow: /auth/forgot-password
Disallow: /auth/reset-password
Disallow: /auth/payment
Disallow: /auth/create-profile/personal-details
Disallow: /auth/create-profile/professional-details
Disallow: /auth/create-profile/documentation-details
Disallow: /auth/membership-form
Disallow: /auth/profile-status
Disallow: /dashboard/

Sitemap: https://ophcommunity.org/sitemap.xml
`;

const SITEMAP_ORG = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ophcommunity.org/auth/signup</loc>
  </url>
</urlset>
`;

const SITEMAP_COM_FALLBACK = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://ophcommunity.com/home</loc>
  </url>
  <url>
    <loc>https://ophcommunity.com/events/online-music-events</loc>
  </url>
  <url>
    <loc>https://ophcommunity.com/find-your-collaborator</loc>
  </url>
  <url>
    <loc>https://ophcommunity.com/leaderboard/top-music-networking-platform-for-creators</loc>
  </url>
  <url>
    <loc>https://ophcommunity.com/resources/music-learning-education</loc>
  </url>
  <url>
    <loc>https://ophcommunity.com/contact</loc>
  </url>
</urlset>
`;

const HOME_SEO = {
  title: 'OPH Community | Music Platform for Artists in India',
  description:
    'Built for artists in India. Find artists by skill, city and language, build your EPK profile and compete in online events. No commission, one-time membership.',
  robots: 'index, follow',
  canonical: 'https://ophcommunity.com/home',
  ogImage: 'https://ophcommunity.com/og/oph-community-platform-overview.jpg',
};

const ROUTE_SEO = {
  '/': HOME_SEO,
  '/home': HOME_SEO,
  '/events/online-music-events': {
    title: 'Online Music Competitions for Artists | OPH Community',
    description:
      "Compete from where you are. Join OPH Community's online events and competitions, save on travel, and get 50% off every event as a member.",
    robots: 'index, follow',
    canonical: 'https://ophcommunity.com/events/online-music-events',
    ogImage: 'https://ophcommunity.com/og/oph-community-online-music-events-50-percent-off.jpg',
  },
  '/find-your-collaborator': {
    title: 'Find Musicians in India: Singers, Rappers | OPH Community',
    description:
      'Search verified music artists by skill, city and language. View their work and EPK, then contact them directly. No agents, no commission.',
    robots: 'index, follow',
    canonical: 'https://ophcommunity.com/find-your-collaborator',
    ogImage: 'https://ophcommunity.com/og/discover-find-artists-by-skill-location.jpg',
  },
  '/leaderboard/top-music-networking-platform-for-creators': {
    title: 'Indie Artists in India: Leaderboard | OPH Community',
    description:
      'See independent artists rising through their work over the last 3 months. Ranked on real activity, not connections. Connect with them directly.',
    robots: 'index, follow',
    canonical:
      'https://ophcommunity.com/leaderboard/top-music-networking-platform-for-creators',
    ogImage: 'https://ophcommunity.com/og/leaderboard-independent-artists-ranking.jpg',
  },
  '/resources/music-learning-education': {
    title: 'Resources for Independent Musicians in India | OPH Community',
    description:
      'Real artist stories, practical tutorials, behind-the-scenes moments and industry knowledge for independent music artists in India. Learn and grow.',
    robots: 'index, follow',
    canonical: 'https://ophcommunity.com/resources/music-learning-education',
    ogImage: 'https://ophcommunity.com/og/resources-tutorials-artist-stories-guides.jpg',
  },
  '/contact': {
    title: 'Contact OPH Community | Reach a Real Person',
    description:
      'Have a question, idea or problem? Message the OPH Community team or call us directly. We reply within 24 hours.',
    robots: 'index, follow',
    canonical: 'https://ophcommunity.com/contact',
    ogImage: 'https://ophcommunity.com/og/oph-community-platform-overview.jpg',
  },
  '/auth/signup': {
    title: 'Join OPH Community | Independent & Specialist Artists',
    description:
      'Choose Independent or Specialist lifetime membership. Build your EPK profile, get found across India, keep 100% of what you earn.',
    robots: 'index, follow',
    canonical: 'https://ophcommunity.org/auth/signup',
    ogImage: 'https://ophcommunity.com/og/oph-community-platform-overview.jpg',
  },
  '/auth/login': {
    title: 'Log In | OPH Community',
    description:
      'Log in to your OPH Community account to access your EPK profile and events. New here? Join as an Independent or Specialist artist.',
    robots: 'noindex, follow',
  },
  '/auth/forgot-password': {
    title: 'Reset Your Password | OPH Community',
    description:
      'Forgot your password? Enter your email to reset your OPH Community password and get back into your account.',
    robots: 'noindex, follow',
  },
  '/auth/reset-password': {
    title: 'Set a New Password | OPH Community',
    description:
      'Set a new password for your OPH Community account and get back to your profile.',
    robots: 'noindex, follow',
  },
};

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function isOrgHost(req) {
  const host = String(req.headers['x-forwarded-host'] || req.hostname || '').toLowerCase();
  return host.includes('ophcommunity.org');
}

app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  return res.status(200).send(isOrgHost(req) ? ROBOTS_ORG : ROBOTS_COM);
});

app.get('/sitemap.xml', async (req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  if (isOrgHost(req)) {
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.status(200).send(SITEMAP_ORG);
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const response = await fetch(`${BACKEND_URL}/sitemap.xml`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (response.ok) {
      const xml = await response.text();
      if (xml.includes('<urlset')) {
        res.setHeader('Cache-Control', 'public, max-age=3600');
        return res.status(200).send(xml);
      }
    }
  } catch (err) {
    console.warn('Dynamic sitemap fetch failed, using fallback:', err.message);
  }

  res.setHeader('Cache-Control', 'public, max-age=300');
  return res.status(200).send(SITEMAP_COM_FALLBACK);
});

// Serve static files from dist directory (disable index so GET / goes through SEO injection)
app.use(express.static(DIST_DIR, { index: false }));

// Handle all routes - inject route SEO tags and serve index.html for client-side routing
app.get('*', (req, res) => {
  const seo = ROUTE_SEO[req.path];
  if (!seo) {
    return res.sendFile(INDEX_HTML_PATH);
  }

  try {
    let html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
    const hasSearchParams = Object.keys(req.query || {}).length > 0;
    const robots =
      req.path === '/find-your-collaborator' && hasSearchParams
        ? 'noindex, follow'
        : seo.robots;

    const metaTags = [
      `<meta name="description" content="${escapeHtml(seo.description)}" />`,
      robots ? `<meta name="robots" content="${escapeHtml(robots)}" />` : '',
      seo.canonical ? `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />` : '',
      `<meta property="og:title" content="${escapeHtml(seo.title)}" />`,
      `<meta property="og:description" content="${escapeHtml(seo.description)}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="OPH Community" />`,
      seo.canonical ? `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />` : '',
      seo.ogImage ? `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />` : '',
    ]
      .filter(Boolean)
      .join('\n  ');

    html = html.replace(
      /<title>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(seo.title)}</title>\n  ${metaTags}`
    );

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(html);
  } catch (err) {
    console.error('HTML SEO injection error:', err.message);
    return res.sendFile(INDEX_HTML_PATH);
  }
});

// Use port 4173 to match nginx configuration
const PORT = process.env.PORT || 4173;
app.listen(PORT, () => {
  console.log(`Frontend server running on port ${PORT}`);
});
