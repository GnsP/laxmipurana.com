import React from 'react';
import styled from 'styled-components';

import { SIDENOTE_STACK } from './ReusableCss';

const SidenoteContainer = styled.aside`
  float: right;
  clear: right;
  inline-size: var(--sidenote-width);
  margin-inline-end: calc(-1 * (var(--sidenote-width) + var(--sidenote-gap)));
  margin-block-end: var(--spacing-md);
  padding-inline-start: 0.85rem;
  border-inline-start: 2px solid var(--border-color);
  font-size: var(--font-size-subtext);
  color: var(--text-muted);
  line-height: 1.65;

  p {
    white-space: normal;
    margin-block: 0 0.5rem;
  }

  p:last-child {
    margin-block-end: 0;
  }

  ${SIDENOTE_STACK} {
    float: none;
    inline-size: 100%;
    margin-inline-end: 0;
    margin-block: 0.75rem 1.35rem;
    padding: var(--spacing-sm) var(--spacing-md);
    font-size: var(--font-size-small);
    line-height: 1.65;
    background-color: var(--surface-muted);
    border-inline-start: 2px solid var(--border-color);
    border-radius: 4px;
  }
`;

export const FullWidth = styled.div`
  inline-size: calc(100% + var(--sidenote-width) + var(--sidenote-gap));

  ${SIDENOTE_STACK} {
    inline-size: 100%;
  }
`;

export default function Sidenote({ children }: { children: React.ReactNode }) {
  return <SidenoteContainer className="sidenote">{children}</SidenoteContainer>;
}
