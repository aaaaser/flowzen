import { router } from '@inertiajs/react';
import type { Locale, ThemeMode } from '@/types';

export function persistUserPreferences(prefs: { locale?: Locale; theme?: ThemeMode }, onSuccess?: () => void) {
  router.patch('/settings/preferences', prefs, {
    preserveScroll: true,
    onSuccess,
  });
}
