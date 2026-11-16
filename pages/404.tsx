import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

import { SITE_CONFIG } from '@app/lib/siteConfig';
import { PageContainer } from '@app/components/Layouts';
import { SEO } from '@app/components/SEO';

const NotFoundCard = styled.section`
  text-align: center;
  padding: clamp(2rem, 5vw, 3.5rem) clamp(1.25rem, 4vw, 2.5rem);
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  box-shadow: var(--shadow-soft);
`;

const ErrorCode = styled.p`
  margin: 0 0 0.5rem;
  font-family: var(--font-english);
  font-size: 0.95rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: var(--gold-accent);
`;

const Title = styled.h1`
  margin: 0 0 0.6rem;
  font-size: clamp(1.6rem, 1.2rem + 2vw, 2.25rem);
  font-weight: 700;
  color: var(--text-color);
`;

const Subtitle = styled.p`
  margin: 0 auto 1.75rem;
  max-inline-size: 34rem;
  font-family: var(--font-english);
  font-size: 0.95rem;
  color: var(--text-muted);
`;

const ActionGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem;
`;

const ActionLink = styled(Link)<{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-block-size: 2.5rem;
  padding: 0.45rem 1.1rem;
  border-radius: 8px;
  font-family: var(--font-primary);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid ${(p) => (p.$primary ? 'var(--accent-color)' : 'var(--border-color)')};
  background-color: ${(p) => (p.$primary ? 'var(--accent-color)' : 'var(--surface-elevated)')};
  color: ${(p) => (p.$primary ? '#ffffff' : 'var(--text-color)')};

  &:hover {
    color: ${(p) => (p.$primary ? '#ffffff' : 'var(--accent-color)')};
    border-color: var(--accent-color);
  }
`;

export default function Custom404() {
  return (
    <>
      <SEO title={`୪୦୪ — ପୃଷ୍ଠା ମିଳିଲା ନାହିଁ | ${SITE_CONFIG.siteNameOdia}`} canonicalPath="/404" />
      <PageContainer>
        <NotFoundCard>
          <ErrorCode lang="en">404</ErrorCode>
          <Title>ଏହି ପୃଷ୍ଠାଟି ମିଳିଲା ନାହିଁ</Title>
          <Subtitle lang="en">
            The requested page could not be found on {SITE_CONFIG.siteNameEnglish}.
          </Subtitle>
          <ActionGroup>
            <ActionLink href="/" $primary>
              ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ
            </ActionLink>
            <ActionLink href="/prachina-laxmipurana">ପ୍ରାଚୀନ ଲକ୍ଷ୍ମୀପୁରାଣ</ActionLink>
            <ActionLink href="/manabasa-laxmipurana">ମାଣବସା ଲକ୍ଷ୍ମୀପୁରାଣ</ActionLink>
          </ActionGroup>
        </NotFoundCard>
      </PageContainer>
    </>
  );
}

