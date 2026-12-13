const express = require("express");
const router = express.Router();
const db = require("../DB/connect");
const { slugifyTitle } = require("../utils/resourceSlug");

const BASE_URL = "https://ophcommunity.com";

const FIXED_PATHS = [
  "/home",
  "/events/online-music-events",
  "/find-your-collaborator",
  "/leaderboard/top-music-networking-platform-for-creators",
  "/resources/music-learning-education",
  "/contact",
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function formatLastMod(dateVal) {
  if (!dateVal) return null;
  const d = new Date(dateVal);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

function buildUrlEntry(loc, lastmod) {
  const safeLoc = escapeXml(loc);
  if (lastmod) {
    return `  <url>\n    <loc>${safeLoc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`;
  }
  return `  <url>\n    <loc>${safeLoc}</loc>\n  </url>`;
}

router.get("/sitemap.xml", async (_req, res) => {
  try {
    const entries = FIXED_PATHS.map((p) => buildUrlEntry(`${BASE_URL}${p}`, null));

    const [eventRows] = await db.query(
      `SELECT id, updated_at, created_at FROM events ORDER BY id DESC`
    );
    for (const ev of eventRows || []) {
      entries.push(
        buildUrlEntry(
          `${BASE_URL}/events/${ev.id}`,
          formatLastMod(ev.updated_at || ev.created_at)
        )
      );
    }

    const [artistRows] = await db.query(
      `SELECT ud.oph_id, ahm.hash, ud.updated_at, ud.created_at
       FROM user_details ud
       LEFT JOIN application_status app ON ud.oph_id = app.oph_id
       LEFT JOIN artist_hash_mapping ahm
         ON ud.oph_id = ahm.oph_id
        AND ahm.is_active = 1
        AND (ahm.expires_at IS NULL OR ahm.expires_at > NOW())
       WHERE IFNULL(ud.is_active, 1) = 1
         AND (
           UPPER(ud.oph_id) LIKE '%-SA-%'
           OR LOWER(TRIM(IFNULL(app.overall_status, ''))) IN ('completed', 'approved')
         )
       ORDER BY ud.oph_id ASC`
    );
    const seenArtists = new Set();
    for (const artist of artistRows || []) {
      const key = artist.hash || artist.oph_id;
      if (!key || seenArtists.has(key)) continue;
      seenArtists.add(key);
      const param = artist.hash
        ? `artist=${encodeURIComponent(artist.hash)}`
        : `id=${encodeURIComponent(artist.oph_id)}`;
      entries.push(
        buildUrlEntry(
          `${BASE_URL}/collaboration-artist-detail?${param}`,
          formatLastMod(artist.updated_at || artist.created_at)
        )
      );
    }

    const resourceTables = [
      { table: "resource_podcast", type: "podcast" },
      { table: "resource_reels", type: "reel" },
      { table: "resource_story", type: "story" },
      { table: "resource_learning", type: "learning" },
    ];
    for (const { table, type } of resourceTables) {
      const [rows] = await db.query(
        `SELECT title, updated_at, created_at FROM ${table} ORDER BY id DESC`
      );
      const seenSlugs = new Set();
      for (const row of rows || []) {
        if (!row.title) continue;
        const slug = slugifyTitle(row.title);
        if (!slug || slug === "item" || seenSlugs.has(slug)) continue;
        seenSlugs.add(slug);
        entries.push(
          buildUrlEntry(
            `${BASE_URL}/resources/${type}/${encodeURIComponent(slug)}`,
            formatLastMod(row.updated_at || row.created_at)
          )
        );
      }
    }

    const capped = entries.slice(0, 50000);
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${capped.join("\n")}\n</urlset>\n`;

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600");
    return res.status(200).send(xml);
  } catch (err) {
    console.error("Sitemap generation error:", err);
    const fallbackEntries = FIXED_PATHS.map((p) =>
      buildUrlEntry(`${BASE_URL}${p}`, null)
    );
    const fallbackXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${fallbackEntries.join("\n")}\n</urlset>\n`;
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    return res.status(200).send(fallbackXml);
  }
});

module.exports = router;
