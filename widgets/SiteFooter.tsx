import React from 'react';

import { Footer } from '@app/components/Footer';
import { NavItem } from '@app/components/Header';
import { SITE_CONFIG } from '@app/lib/siteConfig';

const FOOTER_ITEMS: NavItem[] = [
  { label: 'ମୁଖ୍ୟ ପୃଷ୍ଠା', href: '/' },
  { label: 'ପ୍ରାଚୀନ ଲକ୍ଷ୍ମୀପୁରାଣ', href: '/prachina-laxmipurana' },
  { label: 'ମାଣବସା ଲକ୍ଷ୍ମୀପୁରାଣ', href: '/manabasa-laxmipurana' },
];

export function SiteFooter() {
  return (
    <Footer
      siteNameOdia={SITE_CONFIG.siteNameOdia}
      siteNameEnglish={SITE_CONFIG.siteNameEnglish}
      navItems={FOOTER_ITEMS}
    />
  );
}

