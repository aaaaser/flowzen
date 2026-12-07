import * as React from 'react';
import { Globe, Moon, Sun } from 'lucide-react';
import { Toaster } from 'sonner';
import { FlowzenLogo } from '@/components/common/FlowzenLogo';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { useTranslation } from '@/hooks/useTranslation';

export function AuthLayout({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  const { locale, setLocale, t } = useTranslation();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col lg:flex-row">
      <Toaster position="top-right" theme={theme} richColors />

      <aside className="hidden lg:flex lg:w-[48%] xl:w-[50%] flex-col justify-between border-r border-border bg-card p-12">
        <div>
          <FlowzenLogo />
        </div>

        <div className="max-w-lg space-y-8">
          <div className="space-y-4">
            <p className="text-xs font-medium tracking-wider text-primary uppercase">
              {t.brand.tagline}
            </p>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground leading-snug text-balance">
              {t.auth.heroTitle}
            </h1>
            <p className="text-base text-muted-foreground leading-relaxed">
              {t.auth.heroSubtitle}
            </p>
          </div>

          <div className="divide-y divide-border border-t border-b border-border">
            <div className="py-4">
              <h2 className="text-sm font-semibold text-foreground">{t.auth.heroFeature1Title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t.auth.heroFeature1Desc}</p>
            </div>
            <div className="py-4">
              <h2 className="text-sm font-semibold text-foreground">{t.auth.heroFeature2Title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t.auth.heroFeature2Desc}</p>
            </div>
            <div className="py-4">
              <h2 className="text-sm font-semibold text-foreground">{t.auth.heroFeature3Title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{t.auth.heroFeature3Desc}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>{t.brand.pillars}</span>
          <span>© 2026 FLOWZEN</span>
        </div>
      </aside>

      <main className="flex-1 flex flex-col justify-between p-6 sm:p-10 lg:p-12">
        <div className="flex items-center justify-between">
          <div className="lg:hidden">
            <FlowzenLogo />
          </div>
          <div className="ml-auto flex items-center gap-2">
            <div className="inline-flex items-center rounded-md border border-border bg-card p-0.5">
              <Globe className="ml-2 mr-1 h-3.5 w-3.5 text-muted-foreground" />
              <button
                type="button"
                onClick={() => setLocale('id')}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  locale === 'id' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale('en')}
                className={`rounded px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  locale === 'en' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                EN
              </button>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? t.common.darkMode : t.common.lightMode}
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md py-10">
          <div className="mb-8 space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {title}
            </h2>
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          </div>

          {children}
        </div>

        <div className="text-center text-xs text-muted-foreground lg:hidden">
          {t.brand.tagline} · © 2026 FLOWZEN
        </div>
      </main>
    </div>
  );
}
