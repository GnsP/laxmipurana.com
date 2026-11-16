import React from 'react';
import Link from 'next/link';
import styled from 'styled-components';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';

import { PuranaFrontmatter, PuranaTextMeta } from '@app/lib/mdx';
import { ReaderContainer, TableScrollWrapper } from './Layouts';
import { ProseStyles, SIDENOTE_STACK } from './ReusableCss';
import Sidenote, { FullWidth } from './Sidenote';

const ManuscriptSheet = styled.article`
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1.25rem, 4.5vw, 3.25rem);
  box-shadow: var(--shadow-soft);
`;

const PuranaHeader = styled.div`
  margin-block-end: 2.25rem;
  padding-block-end: 1.5rem;
  border-block-end: 2px double var(--border-color);
`;

const InvocationLine = styled.p`
  margin: 0 0 0.6rem;
  font-family: var(--font-primary);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--gold-accent);
  letter-spacing: 0.03em;
`;

const BadgePill = styled.span`
  display: inline-block;
  margin-block-end: 0.65rem;
  padding: 0.2rem 0.7rem;
  border-radius: 999px;
  border: 1px solid var(--border-color);
  background-color: var(--surface-muted);
  font-family: var(--font-primary);
  font-size: 0.825rem;
  font-weight: 600;
  color: var(--text-muted);
`;

const PuranaTitle = styled.h1`
  margin: 0 0 0.45rem;
  font-size: var(--font-size-h1);
  font-weight: 700;
  color: var(--text-color);
`;

const EnglishSubtitle = styled.p`
  margin: 0 0 0.85rem;
  font-family: var(--font-english);
  font-size: 0.925rem;
  color: var(--text-muted);
`;

const MetaDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem 1.5rem;
  font-family: var(--font-primary);
  font-size: var(--font-size-subtext);
  color: var(--text-muted);

  strong {
    color: var(--text-color);
    font-weight: 600;
  }
`;

const PuranaBody = styled.div`
  ${ProseStyles}
  font-size: var(--font-size-verse);
  line-height: 1.95;
  padding-inline-end: calc(var(--sidenote-width) + var(--sidenote-gap));

  &::after {
    content: '';
    display: table;
    clear: both;
  }

  ${SIDENOTE_STACK} {
    padding-inline-end: 0;
  }

  h2,
  h3 {
    break-after: avoid;
    page-break-after: avoid;
    break-inside: avoid;
  }

  h2 {
    margin-block-start: 2rem;
    font-size: var(--font-size-h2);
    color: var(--accent-color);
  }

  p,
  blockquote {
    break-inside: avoid;
    page-break-inside: avoid;
  }

  p {
    margin-block: 0 1.35rem;
  }

  > p {
    white-space: pre-line;
  }
`;

const CompanionCard = styled.aside`
  margin-block-start: 2rem;
  padding: 1.25rem 1.5rem;
  border-radius: 10px;
  border: 1px solid var(--border-color);
  background-color: var(--surface-color);
  display: flex;
  align-items: safe center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
`;

const CompanionInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;

  span {
    font-family: var(--font-primary);
    font-size: 0.85rem;
    color: var(--text-muted);
  }

  strong {
    font-family: var(--font-primary);
    font-size: 1.15rem;
    color: var(--text-color);
  }
`;

const CompanionLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
`;

const LinkButton = styled(Link) <{ $primary?: boolean }>`
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  min-block-size: 2.35rem;
  padding: 0.4rem 0.95rem;
  border-radius: 7px;
  font-family: var(--font-primary);
  font-size: 0.925rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid ${(p) => (p.$primary ? 'var(--accent-color)' : 'var(--border-color)')};
  background-color: ${(p) => (p.$primary ? 'var(--accent-color)' : 'var(--surface-elevated)')};
  color: ${(p) => (p.$primary ? '#ffffff' : 'var(--text-color)')};

  &:hover {
    color: ${(p) => (p.$primary ? '#ffffff' : 'var(--accent-color)')};
    border-color: var(--accent-color);
    opacity: 0.93;
  }
`;

const readerMdxComponents = {
  Sidenote,
  FullWidth,
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <TableScrollWrapper>
      <table {...props} />
    </TableScrollWrapper>
  ),
};

export interface PuranaReaderProps {
  frontmatter: PuranaFrontmatter;
  mdxSource: MDXRemoteSerializeResult;
  companionVersion: PuranaTextMeta | null;
}

export function PuranaReader({
  frontmatter,
  mdxSource,
  companionVersion,
}: PuranaReaderProps) {
  return (
    <ReaderContainer>
      <ManuscriptSheet className="purana-reader-sheet">
        <PuranaHeader>
          {frontmatter.badge && <BadgePill className="no-print">{frontmatter.badge}</BadgePill>}
          <PuranaTitle>{frontmatter.title}</PuranaTitle>
          {frontmatter.englishTitle && (
            <EnglishSubtitle lang="en">{frontmatter.englishTitle}</EnglishSubtitle>
          )}
          <MetaDetails>
            {frontmatter.author && (
              <span>
                ରଚନା: <strong>{frontmatter.author}</strong>
              </span>
            )}
            {frontmatter.tradition && (
              <span>
                ପରମ୍ପରା: <strong>{frontmatter.tradition}</strong>
              </span>
            )}
          </MetaDetails>
        </PuranaHeader>

        <PuranaBody className="purana-reader-body">
          <MDXRemote {...mdxSource} components={readerMdxComponents} />
        </PuranaBody>
      </ManuscriptSheet>

      <CompanionCard className="no-print" aria-label="ଅନ୍ୟ ସଂସ୍କରଣ (Other version)">
        {companionVersion ? (
          <>
            <CompanionInfo>
              <span>ଅନ୍ୟ ସଂସ୍କରଣଟି ମଧ୍ୟ ପଢ଼ନ୍ତୁ:</span>
              <strong>{companionVersion.frontmatter.title}</strong>
            </CompanionInfo>
            <CompanionLinks>
              <LinkButton href="/">ମୁଖ୍ୟ ପୃଷ୍ଠା ଓ ତୁଳନା</LinkButton>
              <LinkButton href={companionVersion.permalink} $primary>
                <span>{companionVersion.frontmatter.title} ପଢ଼ନ୍ତୁ</span>
                <span className="material-symbols-outlined" aria-hidden="true">
                  arrow_forward
                </span>
              </LinkButton>
            </CompanionLinks>
          </>
        ) : (
          <CompanionLinks>
            <LinkButton href="/">ମୁଖ୍ୟ ପୃଷ୍ଠାକୁ ଫେରନ୍ତୁ</LinkButton>
          </CompanionLinks>
        )}
      </CompanionCard>
    </ReaderContainer>
  );
}
