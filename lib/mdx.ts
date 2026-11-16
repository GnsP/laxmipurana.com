import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const contentDirectory = path.join(process.cwd(), 'content');
const textsDirectory = path.join(contentDirectory, 'texts');

export interface PuranaFrontmatter {
  title: string;
  subtitle: string | null;
  englishTitle: string;
  badge: string;
  author: string;
  tradition: string;
  compositionNote: string | null;
  summary: string;
  highlights: string[];
  slug: string;
  otherSlug: string | null;
  sortPrecedence: number;
}

export interface PuranaTextMeta {
  slug: string;
  permalink: string;
  fileName: string;
  frontmatter: PuranaFrontmatter;
}

export interface PuranaTextWithContent extends PuranaTextMeta {
  content: string;
}

export interface HomeFrontmatter {
  title: string;
  subtitle: string;
  englishSubtitle: string;
  description: string;
}

export interface HomeContentData {
  frontmatter: HomeFrontmatter;
  content: string;
}

export function formatOdiaText(text: string): string {
  return text
    .split('\n')
    .map((line) => {
      if (line.trimStart().startsWith('|')) {
        return line.replace(/ ([?!।॥]+)/g, '\u00A0$1');
      }
      return line.replace(/ ([?!।॥|]+)/g, '\u00A0$1');
    })
    .join('\n');
}

function normalizePuranaFrontmatter(
  data: Record<string, unknown>,
  fallbackSlug: string
): PuranaFrontmatter {
  const slug = typeof data.slug === 'string' && data.slug.trim() ? data.slug.trim() : fallbackSlug;
  const highlights = Array.isArray(data.highlights)
    ? data.highlights.filter((item): item is string => typeof item === 'string')
    : [];

  return {
    title: typeof data.title === 'string' ? data.title : '',
    subtitle: typeof data.subtitle === 'string' ? data.subtitle : null,
    englishTitle: typeof data.englishTitle === 'string' ? data.englishTitle : '',
    badge: typeof data.badge === 'string' ? data.badge : '',
    author: typeof data.author === 'string' ? data.author : '',
    tradition: typeof data.tradition === 'string' ? data.tradition : '',
    compositionNote: typeof data.compositionNote === 'string' ? data.compositionNote : null,
    summary: typeof data.summary === 'string' ? data.summary : '',
    highlights,
    slug,
    otherSlug: typeof data.otherSlug === 'string' ? data.otherSlug : null,
    sortPrecedence:
      typeof data.sortPrecedence === 'number'
        ? data.sortPrecedence
        : typeof data['sort precedence'] === 'number'
          ? (data['sort precedence'] as number)
          : 0,
  };
}

export function getHomeContent(): HomeContentData {
  const homePath = path.join(contentDirectory, 'index.mdx');
  const raw = fs.readFileSync(homePath, 'utf8');
  const { data, content } = matter(raw);

  return {
    frontmatter: {
      title: typeof data.title === 'string' ? data.title : 'ଶ୍ରୀ ଲକ୍ଷ୍ମୀପୁରାଣ',
      subtitle: typeof data.subtitle === 'string' ? data.subtitle : '',
      englishSubtitle: typeof data.englishSubtitle === 'string' ? data.englishSubtitle : '',
      description: typeof data.description === 'string' ? data.description : '',
    },
    content: formatOdiaText(content),
  };
}

export function getAllPuranaTexts(): PuranaTextMeta[] {
  if (!fs.existsSync(textsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(textsDirectory);
  const texts = fileNames
    .filter((fileName) => fileName.endsWith('.mdx'))
    .map((fileName) => {
      const fullPath = path.join(textsDirectory, fileName);
      const raw = fs.readFileSync(fullPath, 'utf8');
      const { data } = matter(raw);
      const fallbackSlug = fileName.replace(/\.mdx$/, '');
      const frontmatter = normalizePuranaFrontmatter(data, fallbackSlug);

      return {
        slug: frontmatter.slug,
        permalink: `/${frontmatter.slug}`,
        fileName,
        frontmatter,
      };
    });

  return texts.sort((a, b) => b.frontmatter.sortPrecedence - a.frontmatter.sortPrecedence);
}

export function getPuranaTextBySlug(slug: string): PuranaTextWithContent {
  const texts = getAllPuranaTexts();
  const target = texts.find((item) => item.slug === slug);

  if (!target) {
    throw new Error(`Purana text with slug "${slug}" not found`);
  }

  const fullPath = path.join(textsDirectory, target.fileName);
  const raw = fs.readFileSync(fullPath, 'utf8');
  const { content } = matter(raw);

  return {
    ...target,
    content: formatOdiaText(content),
  };
}

