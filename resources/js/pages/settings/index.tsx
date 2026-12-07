import * as React from 'react';
import { Head, router, useForm, usePage } from '@inertiajs/react';
import { Globe, Laptop, Shield, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useTheme } from '@/hooks/useTheme';
import { useTranslation } from '@/hooks/useTranslation';
import { AppLayout } from '@/layouts/app-layout';
import { persistUserPreferences } from '@/services/preferencesService';
import type { SharedPageProps, UserSessionInfo } from '@/types';
import { formatDateTime, getInitials } from '@/utils/formatDate';

export default function SettingsPage({ sessions = [] }: { sessions: UserSessionInfo[] }) {
  const { props } = usePage<SharedPageProps>();
  const user = props.auth.user;
  const { locale, setLocale, t } = useTranslation();
  const { theme, setTheme } = useTheme();
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [revokeTarget, setRevokeTarget] = React.useState<UserSessionInfo | null>(null);
  const [revoking, setRevoking] = React.useState(false);

  const profileForm = useForm({
    name: user?.name || '',
    job_title: user?.jobTitle || '',
    bio: user?.bio || '',
  });

  const passwordForm = useForm({
    current_password: '',
    password: '',
    password_confirmation: '',
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    profileForm.patch('/settings/profile', { preserveScroll: true });
  };

  const handleAvatarSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 2 * 1024 * 1024) {
      toast.error(t.settings.avatarHint);
      return;
    }

    router.post('/settings/avatar', { avatar: file }, { forceFormData: true, preserveScroll: true });
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    passwordForm.put('/settings/password', {
      preserveScroll: true,
      onSuccess: () => passwordForm.reset(),
    });
  };

  const handlePreferenceUpdate = (prefs: { locale?: 'id' | 'en'; theme?: 'light' | 'dark' }) => {
    if (prefs.locale) setLocale(prefs.locale);
    if (prefs.theme) setTheme(prefs.theme);
    persistUserPreferences(prefs);
  };

  const handleConfirmRevoke = () => {
    if (!revokeTarget) return;
    setRevoking(true);
    router.delete(`/settings/sessions/${revokeTarget.id}`, {
      preserveScroll: true,
      onFinish: () => {
        setRevoking(false);
        setRevokeTarget(null);
      },
    });
  };

  return (
    <AppLayout breadcrumb={t.nav.accountSettings}>
      <Head title={t.settings.title} />

      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {t.settings.title}
          </h1>
          <p className="text-sm text-muted-foreground">{t.settings.subtitle}</p>
        </div>

        <Tabs defaultValue="profile">
          <TabsList className="flex-wrap">
            <TabsTrigger value="profile">{t.settings.tabs.profile}</TabsTrigger>
            <TabsTrigger value="security">{t.settings.tabs.security}</TabsTrigger>
            <TabsTrigger value="preferences">{t.settings.tabs.preferences}</TabsTrigger>
            <TabsTrigger value="sessions">{t.settings.tabs.sessions}</TabsTrigger>
          </TabsList>

          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>{t.settings.profileCardTitle}</CardTitle>
                <CardDescription>{t.settings.profileCardDesc}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-border pb-6">
                  <Avatar className="h-16 w-16">
                    {user?.avatarUrl && <AvatarImage src={user.avatarUrl} alt={user.name} />}
                    <AvatarFallback className="text-base">{getInitials(user?.name || 'FZ')}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-1.5">
                    <p className="text-sm font-medium text-foreground">{t.settings.avatarLabel}</p>
                    <p className="text-xs text-muted-foreground">{t.settings.avatarHint}</p>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/jpeg,image/webp"
                      onChange={handleAvatarSelected}
                      className="hidden"
                    />
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => fileInputRef.current?.click()}
                    >
                      <Upload className="h-3.5 w-3.5" />
                      <span>{t.settings.uploadAvatar}</span>
                    </Button>
                  </div>
                </div>

                <form onSubmit={handleSaveProfile} className="max-w-xl space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="profile-name">{t.settings.nameLabel}</Label>
                    <Input
                      id="profile-name"
                      required
                      minLength={2}
                      maxLength={80}
                      value={profileForm.data.name}
                      onChange={(e) => profileForm.setData('name', e.target.value)}
                    />
                    {profileForm.errors.name && (
                      <p className="text-xs text-destructive">{profileForm.errors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="profile-email">{t.settings.emailLabel}</Label>
                    <Input id="profile-email" value={user?.email || ''} disabled />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="profile-job">{t.settings.jobTitleLabel}</Label>
                    <Input
                      id="profile-job"
                      maxLength={80}
                      value={profileForm.data.job_title}
                      onChange={(e) => profileForm.setData('job_title', e.target.value)}
                      placeholder={t.settings.jobTitlePlaceholder}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="profile-bio">{t.settings.bioLabel}</Label>
                    <textarea
                      id="profile-bio"
                      rows={3}
                      maxLength={300}
                      value={profileForm.data.bio}
                      onChange={(e) => profileForm.setData('bio', e.target.value)}
                      placeholder={t.settings.bioPlaceholder}
                      className="w-full rounded-md border border-input bg-card px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    />
                  </div>

                  <Button type="submit" disabled={profileForm.processing}>
                    {profileForm.processing ? t.common.saving : t.common.save}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="security">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <CardTitle>{t.settings.securityCardTitle}</CardTitle>
                </div>
                <CardDescription>{t.settings.securityCardDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleChangePassword} className="max-w-md space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="sec-current">{t.settings.currentPasswordLabel}</Label>
                    <Input
                      id="sec-current"
                      type="password"
                      required
                      value={passwordForm.data.current_password}
                      onChange={(e) => passwordForm.setData('current_password', e.target.value)}
                      autoComplete="current-password"
                    />
                    {passwordForm.errors.current_password && (
                      <p className="text-xs text-destructive">{passwordForm.errors.current_password}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="sec-new">{t.settings.newPasswordLabel}</Label>
                    <Input
                      id="sec-new"
                      type="password"
                      required
                      minLength={8}
                      value={passwordForm.data.password}
                      onChange={(e) => passwordForm.setData('password', e.target.value)}
                      autoComplete="new-password"
                    />
                    <p className="text-xs text-muted-foreground">{t.auth.passwordHint}</p>
                    {passwordForm.errors.password && (
                      <p className="text-xs text-destructive">{passwordForm.errors.password}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="sec-confirm">{t.settings.confirmPasswordLabel}</Label>
                    <Input
                      id="sec-confirm"
                      type="password"
                      required
                      minLength={8}
                      value={passwordForm.data.password_confirmation}
                      onChange={(e) => passwordForm.setData('password_confirmation', e.target.value)}
                      autoComplete="new-password"
                    />
                  </div>

                  <Button type="submit" disabled={passwordForm.processing}>
                    {passwordForm.processing ? t.common.saving : t.settings.changePasswordButton}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preferences">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-primary" />
                  <CardTitle>{t.settings.preferencesCardTitle}</CardTitle>
                </div>
                <CardDescription>{t.settings.preferencesCardDesc}</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 first:pt-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{t.settings.languageLabel}</p>
                    <p className="text-sm text-muted-foreground">{t.settings.languageDesc}</p>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-secondary p-1 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => handlePreferenceUpdate({ locale: 'id' })}
                      className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                        locale === 'id' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      Bahasa Indonesia
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePreferenceUpdate({ locale: 'en' })}
                      className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                        locale === 'en' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 last:pb-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{t.settings.themeLabel}</p>
                    <p className="text-sm text-muted-foreground">{t.settings.themeDesc}</p>
                  </div>
                  <div className="inline-flex items-center gap-1 rounded-lg border border-border bg-secondary p-1 self-start sm:self-auto">
                    <button
                      type="button"
                      onClick={() => handlePreferenceUpdate({ theme: 'light' })}
                      className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                        theme === 'light' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {t.common.lightMode}
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePreferenceUpdate({ theme: 'dark' })}
                      className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer ${
                        theme === 'dark' ? 'bg-card text-foreground shadow-xs' : 'text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {t.common.darkMode}
                    </button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sessions">
            <Card>
              <CardHeader>
                <CardTitle>{t.settings.sessionsCardTitle}</CardTitle>
                <CardDescription>{t.settings.sessionsCardDesc}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="divide-y divide-border">
                  {sessions.map((session) => (
                    <li
                      key={session.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-start gap-3 min-w-0">
                        <Laptop className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <p className="truncate text-sm font-medium text-foreground">
                              {session.userAgent ? session.userAgent.slice(0, 68) : t.settings.unknownDevice}
                            </p>
                            {session.isCurrent && (
                              <span className="text-xs font-medium text-primary">
                                · {t.settings.currentSessionTag}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                            {t.settings.lastActiveLabel}: {formatDateTime(session.lastActiveAt, locale)}
                            {session.ipAddress ? ` · ${session.ipAddress}` : ''}
                          </p>
                        </div>
                      </div>
                      {!session.isCurrent && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setRevokeTarget(session)}
                          className="self-start sm:self-auto text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t.settings.revokeSession}</span>
                        </Button>
                      )}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <Dialog open={Boolean(revokeTarget)} onOpenChange={(open) => !open && setRevokeTarget(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.settings.revokeConfirmTitle}</DialogTitle>
              <DialogDescription>{t.settings.revokeConfirmDesc}</DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline" onClick={() => setRevokeTarget(null)} disabled={revoking}>
                {t.common.cancel}
              </Button>
              <Button variant="destructive" onClick={handleConfirmRevoke} disabled={revoking}>
                {revoking ? t.common.loading : t.common.confirm}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </AppLayout>
  );
}
