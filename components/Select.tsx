import React from 'react';
import styled from 'styled-components';

const StyledSelect = styled.select`
  min-inline-size: 10.5rem;
  min-block-size: 2.375rem;
  padding: 0.4rem 0.7rem;
  background-color: var(--surface-elevated);
  color: var(--text-color);
  border: 1px solid var(--border-color);
  border-radius: 6px;
  font-family: var(--font-primary);
  font-size: var(--font-size-small);
  line-height: 1.3;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: var(--accent-color);
  }

  @media (pointer: fine) {
    &,
    &::picker(select) {
      appearance: base-select;
    }

    display: inline-flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;

    &::picker(select) {
      background-color: var(--surface-elevated);
      color: var(--text-color);
      border: 1px solid var(--border-color);
      border-radius: 8px;
      padding: 0.35rem;
      box-shadow: var(--shadow-popover);
      margin-block-start: 0.25rem;
      font-family: var(--font-primary);
    }

    &::picker-icon {
      color: var(--text-muted);
    }

    option {
      padding: 0.45rem 0.65rem;
      border-radius: 5px;
      color: var(--text-color);
      font-family: var(--font-primary);
      cursor: pointer;
    }

    option:hover {
      background-color: var(--surface-muted);
    }

    option:checked {
      font-weight: 600;
      color: var(--accent-color);
      background-color: var(--accent-soft);
    }

    option::checkmark {
      color: var(--accent-color);
    }
  }
`;

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export function Select({ children, ...props }: SelectProps) {
  return <StyledSelect {...props}>{children}</StyledSelect>;
}
