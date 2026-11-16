import { css } from 'styled-components';

export const MOBILE = '@media (max-width: 768px)';
export const DESKTOP = '@media (min-width: 769px)';
export const SIDENOTE_STACK = '@media (max-width: 1024px)';

export const ProseStyles = css`
  font-family: var(--font-primary);
  font-size: var(--font-size-body);
  line-height: 1.9;
  color: var(--text-color);

  h2 {
    font-size: var(--font-size-h2);
    margin-block: 2.25rem 0.85rem;
    padding-block-end: 0.4rem;
    border-block-end: 1px solid var(--border-subtle);
    color: var(--text-color);
  }

  h3 {
    font-size: var(--font-size-h3);
    margin-block: 1.75rem 0.6rem;
    color: var(--text-color);
  }

  p {
    margin-block: 0 1.25rem;
  }

  ul,
  ol {
    margin-block: 0 1.35rem;
    padding-inline-start: 1.5rem;
  }

  li:not(:last-child) {
    margin-block-end: 0.5rem;
  }

  blockquote {
    margin-inline: 0;
    margin-block: 1.5rem;
    padding: 1rem 1.35rem;
    border-inline-start: 3px solid var(--accent-color);
    background-color: var(--surface-muted);
    border-radius: 0 6px 6px 0;

    p:last-child {
      margin-block-end: 0;
    }
  }

  hr {
    border: 0;
    border-block-start: 1px solid var(--border-color);
    margin-block: 2rem;
  }

  table {
    inline-size: 100%;
    border-collapse: collapse;
    margin-block: 1.5rem;
    font-size: var(--font-size-subtext);
    background-color: var(--surface-color);
  }

  caption {
    caption-side: top;
    text-align: start;
    font-weight: 600;
    font-family: var(--font-primary);
    margin-block-end: 0.6rem;
    color: var(--text-muted);
  }

  th,
  td {
    padding: 0.75rem 0.9rem;
    border: 1px solid var(--border-color);
    vertical-align: top;
    text-align: start;
  }

  th {
    background-color: var(--surface-muted);
    font-weight: 600;
  }
`;
