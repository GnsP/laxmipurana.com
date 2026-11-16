import React, { useEffect, useId, useRef } from 'react';
import styled from 'styled-components';

import { useSettings, isTheme, isTextSize } from '@app/lib/SettingsContext';
import { useOnClickOutside } from '@app/lib/hooks/useOnClickOutside';
import { Select } from './Select';
import { MOBILE } from './ReusableCss';

const DesktopPopover = styled.div`
  position: absolute;
  inset-block-start: calc(100% + 0.5rem);
  inset-inline-end: 0;
  z-index: 120;
  inline-size: 23rem;
  max-inline-size: calc(100dvw - 2rem);
  background-color: var(--surface-elevated);
  border: 1px solid var(--border-color);
  border-radius: 10px;
  padding: 1.15rem 1.25rem;
  box-shadow: var(--shadow-popover);
  display: flex;
  flex-direction: column;
  gap: 1rem;

  ${MOBILE} {
    display: none;
  }
`;

const MobileDialog = styled.dialog`
  border: 1px solid var(--border-color);
  border-radius: 12px;
  background-color: var(--surface-elevated);
  color: var(--text-color);
  inline-size: min(92dvw, 24rem);
  padding: 1.25rem;
  box-shadow: var(--shadow-popover);

  &::backdrop {
    background: rgba(0, 0, 0, 0.52);
  }
`;

const DialogInner = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.1rem;
`;

const MenuHeader = styled.div`
  display: flex;
  align-items: safe center;
  justify-content: space-between;
  gap: 0.75rem;
  padding-block-end: 0.65rem;
  border-block-end: 1px solid var(--border-subtle);
`;

const MenuTitle = styled.h2`
  margin: 0;
  font-size: 1.05rem;
  font-weight: 600;
  color: var(--text-color);
`;

const CloseBtn = styled.button`
  min-inline-size: 2.25rem;
  min-block-size: 2.25rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  color: var(--text-muted);
  border: 1px solid transparent;
  border-radius: 6px;
  cursor: pointer;

  &:hover:not(:disabled) {
    color: var(--text-color);
    background-color: var(--surface-muted);
  }
`;

const SettingRow = styled.div`
  display: flex;
  align-items: safe center;
  justify-content: space-between;
  gap: 1rem;
`;

const SettingLabelGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.125rem;

  label,
  strong {
    font-family: var(--font-primary);
    font-size: var(--font-size-subtext);
    font-weight: 600;
    color: var(--text-color);
  }

  label {
    cursor: pointer;
  }

  span {
    font-family: var(--font-english);
    font-size: 0.78rem;
    color: var(--text-muted);
  }
`;

const PrintButton = styled.button`
  min-inline-size: 10.5rem;
  min-block-size: 2.375rem;
  padding: 0.4rem 0.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  border-radius: 6px;
  border: 1px solid var(--border-color);
  background-color: var(--surface-elevated);
  color: var(--text-color);
  font-family: var(--font-primary);
  font-size: var(--font-size-small);
  font-weight: 500;
  cursor: pointer;

  &:hover:not(:disabled) {
    border-color: var(--accent-color);
    color: var(--accent-color);
  }
`;

interface SettingsFieldsProps {
  idPrefix: string;
  onAfterPrint?: () => void;
}

function SettingsFields({ idPrefix, onAfterPrint }: SettingsFieldsProps) {
  const { theme, setTheme, textSize, setTextSize } = useSettings();

  const themeId = `${idPrefix}-theme`;
  const sizeId = `${idPrefix}-text-size`;

  const handlePrint = () => {
    onAfterPrint?.();
    if (typeof window !== 'undefined') {
      setTimeout(() => window.print(), 50);
    }
  };

  return (
    <>
      <SettingRow>
        <SettingLabelGroup>
          <label htmlFor={themeId}>
            ରଙ୍ଗ ଶୈଳୀ · <span lang="en">Theme</span>
          </label>
          <span lang="en">Light, dark, or system default</span>
        </SettingLabelGroup>
        <Select
          id={themeId}
          name="theme"
          value={theme}
          onChange={(e) => {
            if (isTheme(e.target.value)) setTheme(e.target.value);
          }}
        >
          <option value="light">ଆଲୋକ (Light)</option>
          <option value="dark">ଅନ୍ଧାର (Dark)</option>
          <option value="system">ସିଷ୍ଟମ୍ (System)</option>
        </Select>
      </SettingRow>

      <SettingRow>
        <SettingLabelGroup>
          <label htmlFor={sizeId}>
            ଅକ୍ଷର ଆକାର · <span lang="en">Font Size</span>
          </label>
          <span lang="en">Adjust reading text scale</span>
        </SettingLabelGroup>
        <Select
          id={sizeId}
          name="textSize"
          value={textSize}
          onChange={(e) => {
            if (isTextSize(e.target.value)) setTextSize(e.target.value);
          }}
        >
          <option value="small">ଛୋଟ (Small)</option>
          <option value="normal">ସାଧାରଣ (Normal)</option>
          <option value="large">ବଡ଼ (Large)</option>
        </Select>
      </SettingRow>

      <SettingRow>
        <SettingLabelGroup>
          <strong>
            ମୁଦ୍ରଣ · <span lang="en">Print</span>
          </strong>
          <span lang="en">Print-friendly page layout</span>
        </SettingLabelGroup>
        <PrintButton type="button" onClick={handlePrint}>
          <span className="material-symbols-outlined" aria-hidden="true">
            print
          </span>
          <span>
            ପ୍ରିଣ୍ଟ · <span lang="en">Print</span>
          </span>
        </PrintButton>
      </SettingRow>
    </>
  );
}

export interface SettingsMenuProps {
  id?: string;
  isOpen: boolean;
  onClose: () => void;
  containerRef?: React.RefObject<HTMLDivElement | null>;
}

export function SettingsMenu({ id, isOpen, onClose, containerRef }: SettingsMenuProps) {
  const baseId = useId();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const mobileTitleId = `${baseId}-dialog-title`;

  useOnClickOutside(containerRef, () => {
    if (isOpen && typeof window !== 'undefined' && window.innerWidth > 768) {
      onClose();
    }
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || typeof window === 'undefined') return;
    const dialog = dialogRef.current;
    if (!dialog) return;

    const mql = window.matchMedia('(max-width: 768px)');
    const syncDialog = (matches: boolean) => {
      if (matches) {
        if (!dialog.open) {
          dialog.showModal();
        }
      } else if (dialog.open) {
        dialog.close();
      }
    };

    syncDialog(mql.matches);
    const handleChange = (event: MediaQueryListEvent) => syncDialog(event.matches);
    mql.addEventListener('change', handleChange);

    return () => {
      mql.removeEventListener('change', handleChange);
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  return (
    <>
      <DesktopPopover id={id}>
        <MenuHeader>
          <MenuTitle>
            ସେଟିଂସ୍ · <span lang="en">Settings</span>
          </MenuTitle>
          <CloseBtn type="button" onClick={onClose} aria-label="Close settings">
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </CloseBtn>
        </MenuHeader>
        <SettingsFields idPrefix={`${baseId}-desktop`} onAfterPrint={onClose} />
      </DesktopPopover>

      <MobileDialog
        ref={dialogRef}
        aria-labelledby={mobileTitleId}
        onClose={onClose}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            onClose();
          }
        }}
      >
        <DialogInner>
          <MenuHeader>
            <MenuTitle id={mobileTitleId}>
              ସେଟିଂସ୍ · <span lang="en">Settings</span>
            </MenuTitle>
            <CloseBtn type="button" onClick={onClose} aria-label="Close settings">
              <span className="material-symbols-outlined" aria-hidden="true">
                close
              </span>
            </CloseBtn>
          </MenuHeader>
          <SettingsFields idPrefix={`${baseId}-mobile`} onAfterPrint={onClose} />
        </DialogInner>
      </MobileDialog>
    </>
  );
}
