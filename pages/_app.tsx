import React from 'react';
import type { AppProps } from 'next/app';

import '@app/styles/globals.css';
import { SettingsProvider } from '@app/lib/SettingsContext';
import { GoogleAnalytics } from '@app/components/GoogleAnalytics';
import { AppShell, MainArea } from '@app/components/Layouts';
import { SiteHeader } from '@app/widgets/SiteHeader';
import { SiteFooter } from '@app/widgets/SiteFooter';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <SettingsProvider>
      <GoogleAnalytics />
      <a href="#main-content" className="skip-link visually-hidden">
        ମୁଖ୍ୟ ବିଷୟବସ୍ତୁକୁ ଯାଆନ୍ତୁ · Skip to main content
      </a>
      <AppShell>
        <SiteHeader />
        <MainArea id="main-content" tabIndex={-1}>
          <Component {...pageProps} />
        </MainArea>
        <SiteFooter />
      </AppShell>
    </SettingsProvider>
  );
}
