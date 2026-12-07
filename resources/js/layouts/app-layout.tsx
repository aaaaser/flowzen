import * as React from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import {
  BarChart3,
  CheckSquare,
  FolderKanban,
  Globe,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings2,
  Sun,
  UserCog,
  X,
} from 'lucide-react';
import { Toaster, toast } from 'sonner';
import { FlowzenLogo } from '@/components/common/FlowzenLogo';
import { WorkspaceSwitcher } from '@/components/layout/WorkspaceSwitcher';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { APP_ROUTES } from '@/constants/navigation';
import { useTheme } from '@/hooks/useTheme';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/cn';
import { persistUserPreferences } from '@/services/preferencesService';
import type { SharedPageProps } from '@/types';
import { getInitials } from '@/utils/formatDate';

interface AppLayoutProps {
  breadcrumb?: string;
  children: React.ReactNode;
}

export function AppLayout({ breadcrumb, children }: AppLayoutProps) {
  const { url, props } = usePage<SharedPageProps>();
  const user = props.auth.user;
  const activeWorkspace = props.activeWorkspace;
  const { locale, setLocale, t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    if (user?.locale && user.locale !== locale) {
      setLocale(user.locale);
    }
    if (user?.theme && user.theme !== theme) {
      setTheme(user.theme);
    }
  }, [user?.locale, user?.theme, locale, theme, setLocale, setTheme]);

  React.useEffect(() => {
    if (props.flash.success) {
      toast.success(props.flash.success);
    }
    if (props.flash.error) {
      toast.error(props.flash.error);
    }
  }, [props.flash.success, props.flash.error]);

  const navItems = [
    { href: APP_ROUTES.dashboard, label: t.nav.dashboard, icon: LayoutDashboard },
    { href: APP_ROUTES.projects, label: t.nav.projects, icon: FolderKanban },
    { href: APP_ROUTES.tasks, label: t.nav.tasks, icon: CheckSquare },
    { href: APP_ROUTES.reports, label: t.nav.reports, icon: BarChart3 },
    { href: APP_ROUTES.workspaceSettings, label: t.nav.workspaceSettings, icon: Settings2 },
    { href: APP_ROUTES.accountSettings, label: t.nav.accountSettings, icon: UserCog },
  ];

  const currentNavLabel =
    breadcrumb ||
    navItems.find((item) => url.startsWith(item.href))?.label ||
    t.nav.dashboard;

  const handleLanguageChange = (nextLocale: 'id' | 'en') => {
    if (nextLocale === locale) return;
    setLocale(nextLocale);
    persistUserPreferences({ locale: nextLocale });
  };

  const handleThemeToggle = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    persistUserPreferences({ theme: nextTheme });
  };

  const handleLogout = () => {
    router.post(APP_ROUTES.logout);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-card">
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        <Link href={APP_ROUTES.dashboard} className="focus-visible:outline-none">
          <FlowzenLogo />
        </Link>
        <button
          type="button"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden rounded-md p-1.5 text-muted-foreground hover:bg-secondary cursor-pointer"
          aria-label={t.common.close}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="border-b border-border p-3">
        <WorkspaceSwitcher />
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3" aria-label={t.nav.menu}>
        <p className="px-2.5 pb-1.5 text-xs font-medium text-muted-foreground">{t.nav.menu}</p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = url === item.href || url.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className={cn(
                'flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-sm font-medium transition-colors whitespace-nowrap',
                isActive
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border p-3">
        <Link
          href={APP_ROUTES.accountSettings}
          onClick={() => setMobileMenuOpen(false)}
          className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-secondary"
        >
          <Avatar className="h-8 w-8">
            {user?.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
            <AvatarFallback>{getInitials(user?.name || 'FZ')}</AvatarFallback>
          </Avatar>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{user?.name}</p>
            <p className="truncate text-xs text-muted-foreground">{user?.email}</p>
          </div>
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Toaster position="top-right" theme={theme} richColors />

      <aside className="hidden lg:block lg:w-64 lg:shrink-0 border-r border-border">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-border bg-card">
            {sidebarContent}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-border bg-card px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Menu"
            >
              <Menu className="h-4 w-4" />
            </Button>
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <span className="hidden sm:inline truncate max-w-[180px] text-muted-foreground">
                {activeWorkspace?.name}
              </span>
              <span className="hidden sm:inline text-muted-foreground">/</span>
              <span className="truncate font-medium text-foreground">{currentNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center rounded-md border border-border bg-background p-0.5">
              <Globe className="ml-2 mr-1 hidden sm:block h-3.5 w-3.5 text-muted-foreground" />
              <button
                type="button"
                onClick={() => handleLanguageChange('id')}
                className={cn(
                  'rounded px-2 py-1 text-xs font-medium transition-colors cursor-pointer',
                  locale === 'id' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => handleLanguageChange('en')}
                className={cn(
                  'rounded px-2 py-1 text-xs font-medium transition-colors cursor-pointer',
                  locale === 'en' ? 'bg-secondary text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                EN
              </button>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={handleThemeToggle}
              aria-label={theme === 'light' ? t.common.darkMode : t.common.lightMode}
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-md border border-border bg-background px-2 py-1 hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
                >
                  <Avatar className="h-7 w-7">
                    {user?.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
                    <AvatarFallback>{getInitials(user?.name || 'FZ')}</AvatarFallback>
                  </Avatar>
                  <span className="hidden md:inline max-w-[140px] truncate text-sm font-medium text-foreground">
                    {user?.name}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>
                  <div className="space-y-0.5">
                    <p className="truncate text-sm font-medium text-foreground">{user?.name}</p>
                    <p className="truncate text-xs font-normal text-muted-foreground">{user?.email}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href={APP_ROUTES.accountSettings}>
                    <UserCog className="h-4 w-4 text-muted-foreground" />
                    <span>{t.nav.accountSettings}</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onSelect={handleLogout} className="text-destructive focus:text-destructive">
                  <LogOut className="h-4 w-4" />
                  <span>{t.nav.logout}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-6xl">{children}</div>
        </main>
      </div>
    </div>
  );
}
