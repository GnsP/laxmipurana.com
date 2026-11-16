import React from 'react';
import type { GetStaticPaths, GetStaticProps } from 'next';
import { MDXRemoteSerializeResult } from 'next-mdx-remote';
import { serialize } from 'next-mdx-remote/serialize';
import remarkGfm from 'remark-gfm';

import {
  getAllPuranaTexts,
  getPuranaTextBySlug,
  PuranaFrontmatter,
  PuranaTextMeta,
} from '@app/lib/mdx';
import { SITE_CONFIG } from '@app/lib/siteConfig';
import { SEO } from '@app/components/SEO';
import { PuranaReader } from '@app/components/PuranaReader';

interface PuranaPageProps {
  slug: string;
  frontmatter: PuranaFrontmatter;
  mdxSource: MDXRemoteSerializeResult;
  companionVersion: PuranaTextMeta | null;
}

export default function PuranaPage({
  slug,
  frontmatter,
  mdxSource,
  companionVersion,
}: PuranaPageProps) {
  return (
    <>
      <SEO
        title={`${frontmatter.title} | ${SITE_CONFIG.siteNameOdia}`}
        description={frontmatter.summary}
        canonicalPath={`/${slug}`}
        type="book"
        author={frontmatter.author}
      />

      <PuranaReader
        frontmatter={frontmatter}
        mdxSource={mdxSource}
        companionVersion={companionVersion}
      />
    </>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const texts = getAllPuranaTexts();

  return {
    paths: texts.map((item) => ({
      params: { slug: item.slug },
    })),
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<PuranaPageProps, { slug: string }> = async ({
  params,
}) => {
  const slug = params?.slug;
  if (!slug) {
    throw new Error('Missing slug parameter');
  }

  const allTexts = getAllPuranaTexts();
  const purana = getPuranaTextBySlug(slug);
  const companionVersion =
    allTexts.find((item) => item.slug === purana.frontmatter.otherSlug) ?? null;

  const mdxSource = await serialize(purana.content, {
    mdxOptions: {
      remarkPlugins: [remarkGfm],
    },
  });

  return {
    props: {
      slug: purana.slug,
      frontmatter: purana.frontmatter,
      mdxSource,
      companionVersion,
    },
  };
};

