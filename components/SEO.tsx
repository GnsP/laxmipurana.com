import React from 'react';
import Head from 'next/head';

import { SITE_CONFIG } from '@app/lib/siteConfig';

export interface SEOProps {
  title: string;
  description?: string;
  canonicalPath?: string;
  type?: 'website' | 'book' | 'article';
  author?: string;
}

export function SEO({
  title,
  description = SITE_CONFIG.defaultDescription,
  canonicalPath = '/',
  type = 'website',
  author,
}: SEOProps) {
  const normalizedPath = canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`;
  const canonicalUrl =
    normalizedPath === '/' ? SITE_CONFIG.domain : `${SITE_CONFIG.domain}${normalizedPath}`;

  const structuredData =
    type === 'book'
      ? {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: title,
          description,
          inLanguage: 'or',
          url: canonicalUrl,
          ...(author ? { author: { '@type': 'Person', name: author } } : {}),
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: SITE_CONFIG.fullTitle,
          description,
          inLanguage: 'or',
          url: SITE_CONFIG.domain,
        };

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type === 'book' ? 'book' : 'website'} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:locale" content="or_IN" />
      <meta property="og:site_name" content={SITE_CONFIG.fullTitle} />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </Head>
  );
}

