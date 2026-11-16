import styled from 'styled-components';

export const AppShell = styled.div`
  min-block-size: 100dvh;
  display: flex;
  flex-direction: column;
`;

export const MainArea = styled.main`
  flex: 1 0 auto;
  inline-size: 100%;
  padding-block: 2rem 3.5rem;
`;

export const PageContainer = styled.div`
  inline-size: 100%;
  max-inline-size: 62rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2rem);
`;

export const ReaderContainer = styled.div`
  inline-size: 100%;
  max-inline-size: 68rem;
  margin-inline: auto;
  padding-inline: clamp(1rem, 4vw, 2rem);
`;

export const TableScrollWrapper = styled.div`
  inline-size: 100%;
  overflow-x: auto;
  margin-block: 1.5rem;

  table {
    margin-block: 0;
    min-inline-size: 34rem;
  }
`;
