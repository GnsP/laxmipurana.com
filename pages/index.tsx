import React from 'react';
import type { GetStaticProps } from 'next';
import styled from 'styled-components';
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';

import {
  getAllPuranaTexts,
  getHomeContent,
  HomeFrontmatter,
  PuranaTextMeta,
} from '@app/lib/mdx';
import { SITE_CONFIG } from '@app/lib/siteConfig';
import { PageContainer, TableScrollWrapper } from '@app/components/Layouts';
import { ProseStyles } from '@app/components/ReusableCss';
import { SEO } from '@app/components/SEO';
import Sidenote, { FullWidth } from '@app/components/Sidenote';
import { VersionCardsWidget } from '@app/widgets/VersionCardsWidget';

const HeroSection = styled.section`
  text-align: center;
  padding: clamp(1.5rem, 4vw, 2.5rem) clamp(1rem, 3vw, 2rem);
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  box-shadow: var(--shadow-soft);
`;

const InvocationText = styled.p`
  margin: 0 0 0.5rem;
  font-family: var(--font-primary);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--gold-accent);
  letter-spacing: 0.03em;
`;

const HeroTitle = styled.h1`
  margin: 0 0 0.55rem;
  font-size: clamp(2rem, 1.4rem + 2.5vw, 2.8rem);
  font-weight: 700;
  color: var(--text-color);
`;

const HeroSubtitle = styled.p`
  margin: 0 auto 0.55rem;
  max-inline-size: 42rem;
  font-family: var(--font-primary);
  font-size: 1.15rem;
  font-weight: 500;
  color: var(--accent-color);
`;

const HeroEnglish = styled.p`
  margin: 0 auto;
  max-inline-size: 40rem;
  font-family: var(--font-english);
  font-size: 0.925rem;
  color: var(--text-muted);
`;

const EditorialSection = styled.section`
  background-color: var(--surface-color);
  border: 1px solid var(--border-color);
  border-radius: 14px;
  padding: clamp(1.5rem, 4vw, 2.75rem) clamp(1.25rem, 4vw, 3rem);
  box-shadow: var(--shadow-soft);
  ${ProseStyles}

  h2:first-child {
    margin-block-start: 0;
  }
`;

const homeMdxComponents = {
  Sidenote,
  FullWidth,
  table: (props: React.TableHTMLAttributes<HTMLTableElement>) => (
    <TableScrollWrapper>
      <table {...props} />
    </TableScrollWrapper>
  ),
};

interface HomePageProps {
  frontmatter: HomeFrontmatter;
  mdxSource: MDXRemoteSerializeResult;
  versions: PuranaTextMeta[];
}

export default function HomePage({ frontmatter, mdxSource, versions }: HomePageProps) {
  return (
    <>
      <SEO
        title={SITE_CONFIG.fullTitle}
        description={frontmatter.description || SITE_CONFIG.defaultDescription}
        canonicalPath="/"
      />

      <PageContainer>
        <HeroSection>
          <InvocationText>॥ ଶ୍ରୀ ॥</InvocationText>
          <HeroTitle>{frontmatter.title}</HeroTitle>
          {frontmatter.subtitle && <HeroSubtitle>{frontmatter.subtitle}</HeroSubtitle>}
          {frontmatter.englishSubtitle && (
            <HeroEnglish lang="en">{frontmatter.englishSubtitle}</HeroEnglish>
          )}
        </HeroSection>

        <VersionCardsWidget versions={versions} />

        <EditorialSection>
          <MDXRemote {...mdxSource} components={homeMdxComponents} />
        </EditorialSection>
      </PageContainer>
    </>
  );
}

export const getStaticProps: GetStaticProps<HomePageProps> = async () => {
  const home = getHomeContent();
  const versions = getAllPuranaTexts();
  const mdxSource = await serialize(home.content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
    },
  });

  return {
    props: {
      frontmatter: home.frontmatter,
      mdxSource,
      versions,
    },
  };
};
