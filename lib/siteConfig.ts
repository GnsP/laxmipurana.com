export interface PuranaRouteInfo {
  slug: string;
  href: string;
  odiaTitle: string;
  shortOdiaTitle: string;
  englishTitle: string;
  badge: string;
}

export const SITE_CONFIG = {
  domain: 'https://laxmipurana.com',
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || 'G-WMT00EQ97P',
  siteNameOdia: 'ଲକ୍ଷ୍ମୀପୁରାଣ',
  siteNameEnglish: 'laxmipurana.com',
  fullTitle: 'ଲକ୍ଷ୍ମୀପୁରାଣ | laxmipurana.com',
  defaultDescription:
    'ବଳରାମ ଦାସଙ୍କ ରଚିତ ପ୍ରାଚୀନ ଲକ୍ଷ୍ମୀପୁରାଣ ଏବଂ ପାରମ୍ପରିକ ମାଣବସା ଲକ୍ଷ୍ମୀପୁରାଣ — ଉଭୟ ସଂସ୍କରଣର ମୂଳ ପାଠ ଓ ତୁଳନାତ୍ମକ ପରିଚୟ।',
  versions: [
    {
      slug: 'prachina-laxmipurana',
      href: '/prachina-laxmipurana',
      odiaTitle: 'ପ୍ରାଚୀନ ଲକ୍ଷ୍ମୀପୁରାଣ',
      shortOdiaTitle: 'ପ୍ରାଚୀନ ପାଠ',
      englishTitle: 'Prachina Laxmipurana (Original Classical Text)',
      badge: 'ମୂଳ ପ୍ରାଚୀନ ସଂସ୍କରଣ',
    },
    {
      slug: 'manabasa-laxmipurana',
      href: '/manabasa-laxmipurana',
      odiaTitle: 'ମାଣବସା (ନୂତନ) ଲକ୍ଷ୍ମୀପୁରାଣ',
      shortOdiaTitle: 'ମାଣବସା ପାଠ',
      englishTitle: 'Manabasa Laxmipurana (Ritualistic Recitation Version)',
      badge: 'ପାରମ୍ପରିକ ବ୍ରତ ସଂସ୍କରଣ',
    },
  ] satisfies PuranaRouteInfo[],
};

