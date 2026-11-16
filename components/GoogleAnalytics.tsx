import React from 'react';
import Script from 'next/script';

import { SITE_CONFIG } from '@app/lib/siteConfig';

export interface GoogleAnalyticsProps {
  gaId?: string;
}

export function GoogleAnalytics({ gaId = SITE_CONFIG.gaMeasurementId }: GoogleAnalyticsProps) {
  if (!gaId) {
    return null;
  }

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', ${JSON.stringify(gaId)});
        `}
      </Script>
    </>
  );
}

