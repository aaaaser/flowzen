import * as React from 'react';
import { I18nContext } from '@/contexts/I18nContext';

export function useTranslation() {
  const ctx = React.useContext(I18nContext);
  if (!ctx) {
    throw new Error('useTranslation must be used within I18nProvider');
  }
  return ctx;
}
