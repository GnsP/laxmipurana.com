import React from 'react';
import { useRouter } from 'next/router';

import { Header, NavItem } from '@app/components/Header';
import { SITE_CONFIG } from '@app/lib/siteConfig';

const NAV_ITEMS: NavItem[] = [
  { label: 'ମୁଖ୍ୟ ପୃଷ୍ଠା', href: '/' },
  { label: 'ପ୍ରାଚୀନ ଲକ୍ଷ୍ମୀପୁରାଣ', href: '/prachina-laxmipurana' },
  { label: 'ମାଣବସା ଲକ୍ଷ୍ମୀପୁରାଣ', href: '/manabasa-laxmipurana' },
];

export function SiteHeader() {
  const router = useRouter();
  const rawPath = router.asPath.split('?')[0].split('#')[0] || '/';
  const cleanPath = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;

  return (
    <Header
      siteTitleOdia={SITE_CONFIG.siteNameOdia}
      siteTitleEnglish={SITE_CONFIG.siteNameEnglish}
      navItems={NAV_ITEMS}
      currentPath={cleanPath}
    />
  );
}

