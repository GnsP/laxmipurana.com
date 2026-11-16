import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

import { NavItem } from './Header';

const FooterWrapper = styled.footer`
  border-block-start: 1px solid var(--border-color);
  background-color: var(--surface-color);
  padding-block: 2rem 2.5rem;
  margin-block-start: auto;
`;

const FooterInner = styled.div`
  max-inline-size: 62rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2rem);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 0.9rem;
`;

const FooterNav = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 1.5rem;
`;

const FooterLink = styled(Link)`
  font-family: var(--font-primary);
  font-size: 0.95rem;
  color: var(--text-color);
  text-decoration: none;

  &:hover {
    color: var(--accent-color);
    text-decoration: underline;
  }
`;

const FooterNote = styled.p`
  margin: 0;
  font-size: var(--font-size-small);
  color: var(--text-muted);
  max-inline-size: 42rem;
`;

export interface FooterProps {
  siteNameOdia: string;
  siteNameEnglish: string;
  navItems: NavItem[];
}

export function Footer({ siteNameOdia, siteNameEnglish, navItems }: FooterProps) {
  return (
    <FooterWrapper className="no-print">
      <FooterInner>
        <FooterNav aria-label="Footer">
          {navItems.map((item) => (
            <FooterLink key={item.href} href={item.href}>
              {item.label}
            </FooterLink>
          ))}
        </FooterNav>
        <FooterNote>
          {siteNameOdia} (<span lang="en">{siteNameEnglish}</span>) — ଓଡ଼ିଆ ସାହିତ୍ୟ ଓ ସଂସ୍କୃତିର
          ଅମୂଲ୍ୟ ଐତିହ୍ୟର ସଂରକ୍ଷଣ ଓ ସହଜ ପଠନ ପାଇଁ ସମର୍ପିତ।
        </FooterNote>
      </FooterInner>
    </FooterWrapper>
  );
}
