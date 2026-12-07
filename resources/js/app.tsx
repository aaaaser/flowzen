import '../css/app.css';
import { createRoot } from 'react-dom/client';
import { createInertiaApp, type ResolvedComponent } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { TooltipProvider } from '@/components/ui/tooltip';
import { I18nProvider } from '@/contexts/I18nContext';
import { ThemeProvider } from '@/contexts/ThemeContext';
import type { SharedPageProps } from '@/types';

const appName = import.meta.env.VITE_APP_NAME || 'FLOWZEN';

createInertiaApp({
  title: (title) => (title ? `${title} — ${appName}` : `${appName} — Work Smarter. Flow Better.`),
  resolve: (name) =>
    resolvePageComponent(
      `./pages/${name}.tsx`,
      import.meta.glob<ResolvedComponent>('./pages/**/*.tsx')
    ),
  setup({ el, App, props }) {
    if (!el) return;

    const initialProps = props.initialPage.props as unknown as SharedPageProps;
    const initialLocale = initialProps.auth?.user?.locale || initialProps.locale || 'id';
    const initialTheme = initialProps.auth?.user?.theme || 'light';

    const root = createRoot(el);
    root.render(
      <I18nProvider initialLocale={initialLocale}>
        <ThemeProvider initialTheme={initialTheme}>
          <TooltipProvider>
            <App {...props} />
          </TooltipProvider>
        </ThemeProvider>
      </I18nProvider>
    );
  },
  progress: {
    color: '#2563eb',
  },
});
