import React from 'react';
import Document, {
  Html,
  Head,
  Main,
  NextScript,
  DocumentContext,
  DocumentInitialProps,
} from 'next/document';
import type { AppType } from 'next/app';
import { ServerStyleSheet } from 'styled-components';

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var root = document.documentElement;
    var theme = localStorage.getItem('theme');
    var textSize = localStorage.getItem('textSize');
    var meta = document.querySelector('meta[name="color-scheme"]');

    if (theme === 'light' || theme === 'dark') {
      root.setAttribute('data-theme', theme);
      if (meta) meta.setAttribute('content', theme);
    } else {
      var isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      root.setAttribute('data-theme', isDark ? 'dark' : 'light');
      if (meta) meta.setAttribute('content', 'light dark');
    }

    if (textSize === 'small' || textSize === 'normal' || textSize === 'large') {
      root.setAttribute('data-text-size', textSize);
    }
  } catch (e) {}
})();
`;

export default class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext): Promise<DocumentInitialProps> {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App: AppType) => (props: React.ComponentProps<AppType>) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: [initialProps.styles, sheet.getStyleElement()],
      };
    } finally {
      sheet.seal();
    }
  }

  render() {
    return (
      <Html lang="or">
        <Head>
          <meta name="color-scheme" content="light dark" />
          <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Noto+Sans+Oriya:wght@400..700&family=Noto+Sans:ital,wght@0,400..700;1,400..700&display=swap"
          />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
