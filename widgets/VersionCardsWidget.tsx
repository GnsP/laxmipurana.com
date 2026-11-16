import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';

import { PuranaTextMeta } from '@app/lib/mdx';
import { MOBILE } from '@app/components/ReusableCss';

const CardsGrid = styled.div`
  display: grid;
  inline-size: 100%;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  grid-template-rows: auto auto 1fr auto;
  column-gap: 1.5rem;
  row-gap: 0.9rem;
  margin-block: 1.75rem 2.75rem;

  ${MOBILE} {
    grid-template-columns: 1fr;
    grid-template-rows: auto;
    row-gap: 1.25rem;
  }
`;

const VersionCard = styled.article`
  grid-row: span 4;
  min-inline-size: 0;
  display: grid;
  grid-template-rows: auto auto 1fr auto;
  grid-template-rows: subgrid;
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-block-start: 4px solid var(--accent-color);
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: var(--shadow-soft);

  ${MOBILE} {
    grid-row: auto;
    display: flex;
    flex-direction: column;
    gap: 0.9rem;
  }
`;

const CardTop = styled.div`
  min-inline-size: 0;
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
`;

const Badge = styled.span`
  align-self: flex-start;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background-color: var(--accent-soft);
  color: var(--accent-color);
  font-family: var(--font-primary);
  font-size: 0.8rem;
  font-weight: 700;
`;

const CardTitle = styled.h2`
  margin: 0.2rem 0 0;
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-color);
`;

const CardEnglishTitle = styled.p`
  margin: 0;
  font-family: var(--font-english);
  font-size: 0.85rem;
  color: var(--text-muted);
`;

const CardSummary = styled.p`
  margin: 0;
  min-inline-size: 0;
  font-size: 1.075rem;
  line-height: 1.78;
  color: var(--text-color);
`;

const CardActionWrap = styled.div`
  min-inline-size: 0;
  inline-size: 100%;
  padding-block-start: 0.35rem;
`;

const ReadButton = styled(Link)`
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.45rem;
  inline-size: 100%;
  max-inline-size: 100%;
  min-block-size: 2.75rem;
  padding: 0.65rem 1rem;
  border-radius: 8px;
  background-color: var(--accent-color);
  color: #ffffff;
  font-family: var(--font-primary);
  font-size: 1rem;
  font-weight: 600;
  line-height: 1.4;
  text-align: center;
  text-decoration: none;

  &:hover {
    color: #ffffff;
    background-color: var(--accent-strong);
  }
`;

const ButtonLabel = styled.span`
  min-inline-size: 0;
  overflow-wrap: break-word;
`;

export interface VersionCardsWidgetProps {
  versions: PuranaTextMeta[];
}

export function VersionCardsWidget({ versions }: VersionCardsWidgetProps) {
  return (
    <CardsGrid>
      {versions.map((version) => {
        const { frontmatter, permalink, slug } = version;
        return (
          <VersionCard key={slug}>
            <CardTop>
              {frontmatter.badge && <Badge>{frontmatter.badge}</Badge>}
              <CardTitle>{frontmatter.title}</CardTitle>
              {frontmatter.englishTitle && (
                <CardEnglishTitle lang="en">{frontmatter.englishTitle}</CardEnglishTitle>
              )}
            </CardTop>

            <CardSummary>{frontmatter.summary}</CardSummary>
            <CardActionWrap>
              <ReadButton href={permalink}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  menu_book
                </span>
                <ButtonLabel>ପଢ଼ନ୍ତୁ</ButtonLabel>
              </ReadButton>
            </CardActionWrap>
          </VersionCard>
        );
      })}
    </CardsGrid>
  );
}
