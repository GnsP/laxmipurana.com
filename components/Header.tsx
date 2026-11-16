import React, { useId, useRef, useState } from 'react';
import Link from 'next/link';
import styled from 'styled-components';

import { SettingsMenu } from './SettingsMenu';
import { MOBILE } from './ReusableCss';

export interface NavItem {
  label: string;
  href: string;
}

export interface HeaderProps {
  siteTitleOdia: string;
  siteTitleEnglish: string;
  navItems: NavItem[];
  currentPath: string;
}

const HeaderBar = styled.header`
  background-color: var(--surface-color);
  border-block-end: 2px solid var(--border-color);
  box-shadow: 0 1px 8px rgba(0, 0, 0, 0.04);
`;

const TopAccentRule = styled.div`
  block-size: 3px;
  background: linear-gradient(
    90deg,
    var(--accent-color) 0%,
    var(--gold-accent) 50%,
    var(--accent-color) 100%
  );
`;

const HeaderInner = styled.div`
  max-inline-size: 68rem;
  margin-inline: auto;
  padding: 0.75rem clamp(1rem, 4vw, 2rem);
  display: flex;
  align-items: safe center;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
`;

const BrandLink = styled(Link)`
  display: inline-flex;
  flex-direction: column;
  text-decoration: none;
  color: var(--text-color);
  gap: 0.05rem;

  &:hover {
    color: var(--accent-color);
  }
`;

const BrandOdia = styled.span`
  font-family: var(--font-primary);
  font-size: 1.4rem;
  font-weight: 700;
  line-height: 1.25;
  color: inherit;
`;

const BrandEnglish = styled.span`
  font-family: var(--font-english);
  font-size: 0.75rem;
  letter-spacing: 0.04em;
  color: var(--text-muted);
`;

const RightControls = styled.div`
  display: flex;
  align-items: safe center;
  gap: 0.5rem;
`;

const DesktopNav = styled.nav`
  display: flex;
  align-items: safe center;

  ${MOBILE} {
    display: none;
  }
`;

const NavList = styled.ul`
  display: flex;
  align-items: safe center;
  gap: 0.35rem;
  list-style: none;
  margin: 0;
  padding: 0;
`;

const NavAnchor = styled(Link)<{ $active?: boolean }>`
  display: inline-flex;
  align-items: center;
  min-block-size: 2.35rem;
  padding: 0.35rem 0.8rem;
  border-radius: 6px;
  font-family: var(--font-primary);
  font-size: 1rem;
  font-weight: ${(p) => (p.$active ? 700 : 500)};
  text-decoration: none;
  color: ${(p) => (p.$active ? 'var(--accent-color)' : 'var(--text-color)')};

  &:hover {
    background-color: var(--surface-muted);
    color: var(--accent-color);
  }
`;

const IconButton = styled.button<{ $active?: boolean }>`
  min-inline-size: 2.45rem;
  min-block-size: 2.45rem;
  padding: 0.35rem 0.6rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.35rem;
  background-color: ${(p) => (p.$active ? 'var(--accent-soft)' : 'var(--surface-elevated)')};
  color: ${(p) => (p.$active ? 'var(--accent-color)' : 'var(--text-color)')};
  border: 1px solid ${(p) => (p.$active ? 'var(--accent-color)' : 'var(--border-color)')};
  border-radius: 6px;
  font-family: var(--font-primary);
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: var(--accent-color);
    color: var(--accent-color);
  }
`;

const SettingsAnchorWrap = styled.div`
  position: relative;
`;

const MobileMenuBtn = styled(IconButton)`
  display: none;

  ${MOBILE} {
    display: inline-flex;
  }
`;

const MobileNavDrawer = styled.nav`
  display: none;

  ${MOBILE} {
    display: block;
    inline-size: 100%;
    border-block-start: 1px solid var(--border-subtle);
    padding-block-start: 0.65rem;
  }
`;

const MobileNavList = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

export function Header({
  siteTitleOdia,
  siteTitleEnglish,
  navItems,
  currentPath,
}: HeaderProps) {
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const settingsWrapRef = useRef<HTMLDivElement | null>(null);
  const settingsPopoverId = useId();
  const mobileNavId = useId();

  return (
    <HeaderBar className="no-print">
      <TopAccentRule aria-hidden="true" />
      <HeaderInner>
        <BrandLink href="/" onClick={() => setIsMobileMenuOpen(false)}>
          <BrandOdia>{siteTitleOdia}</BrandOdia>
          <BrandEnglish lang="en">{siteTitleEnglish}</BrandEnglish>
        </BrandLink>

        <RightControls>
          <DesktopNav aria-label="Primary">
            <NavList>
              {navItems.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <li key={item.href}>
                    <NavAnchor
                      href={item.href}
                      $active={isActive}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {item.label}
                    </NavAnchor>
                  </li>
                );
              })}
            </NavList>
          </DesktopNav>

          <SettingsAnchorWrap ref={settingsWrapRef}>
            <IconButton
              type="button"
              $active={isSettingsOpen}
              aria-expanded={isSettingsOpen}
              aria-controls={settingsPopoverId}
              aria-label="ପାଠକ ସେଟିଂସ୍ (Reader settings)"
              onClick={() => setIsSettingsOpen((prev) => !prev)}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                tune
              </span>
              <span>ସେଟିଂସ୍</span>
            </IconButton>

            <SettingsMenu
              id={settingsPopoverId}
              isOpen={isSettingsOpen}
              onClose={() => setIsSettingsOpen(false)}
              containerRef={settingsWrapRef}
            />
          </SettingsAnchorWrap>

          <MobileMenuBtn
            type="button"
            $active={isMobileMenuOpen}
            aria-expanded={isMobileMenuOpen}
            aria-controls={mobileNavId}
            aria-label="Toggle navigation menu"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {isMobileMenuOpen ? 'close' : 'menu'}
            </span>
          </MobileMenuBtn>
        </RightControls>

        {isMobileMenuOpen && (
          <MobileNavDrawer id={mobileNavId} aria-label="Mobile Primary">
            <MobileNavList>
              {navItems.map((item) => {
                const isActive = currentPath === item.href;
                return (
                  <li key={item.href}>
                    <NavAnchor
                      href={item.href}
                      $active={isActive}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {item.label}
                    </NavAnchor>
                  </li>
                );
              })}
            </MobileNavList>
          </MobileNavDrawer>
        )}
      </HeaderInner>
    </HeaderBar>
  );
}
