import React from "react";
import { Helmet } from "react-helmet";

const DEFAULT_OG_IMAGE =
  "https://ophcommunity.com/og/oph-community-platform-overview.jpg";

export default function SEO({
  title,
  description,
  robots = "index, follow",
  canonical,
  ogTitle,
  ogDescription,
  ogType = "website",
  ogUrl,
  ogImage = DEFAULT_OG_IMAGE,
  jsonLd,
}) {
  const resolvedOgTitle = ogTitle || title;
  const resolvedOgDescription = ogDescription || description;
  const resolvedOgUrl = ogUrl || canonical;

  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {robots && <meta name="robots" content={robots} />}
      {canonical && <link rel="canonical" href={canonical} />}

      {resolvedOgTitle && (
        <meta property="og:title" content={resolvedOgTitle} />
      )}
      {resolvedOgDescription && (
        <meta property="og:description" content={resolvedOgDescription} />
      )}
      {ogType && <meta property="og:type" content={ogType} />}
      <meta property="og:site_name" content="OPH Community" />
      {resolvedOgUrl && <meta property="og:url" content={resolvedOgUrl} />}
      {ogImage && <meta property="og:image" content={ogImage} />}

      {jsonLd && (
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      )}
    </Helmet>
  );
}
