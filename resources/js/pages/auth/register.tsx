import * as React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_ROUTES } from '@/constants/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { AuthLayout } from '@/layouts/auth-layout';

export default function RegisterPage() {
  const { locale, t } = useTranslation();
  const { data, setData, post, processing, errors } = useForm({
    name: '',
    email: '',
    password: '',
    locale,
  });

  React.useEffect(() => {
    setData('locale', locale);
  }, [locale, setData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(APP_ROUTES.register);
  };

  const firstError = errors.name || errors.email || errors.password;

  return (
    <AuthLayout title={t.auth.registerTitle} subtitle={t.auth.registerSubtitle}>
      <Head title={t.auth.registerTitle} />

      {firstError && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{firstError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="reg-name">{t.auth.nameLabel}</Label>
          <Input
            id="reg-name"
            required
            minLength={2}
            maxLength={80}
            value={data.name}
            onChange={(e) => setData('name', e.target.value)}
            placeholder={t.auth.namePlaceholder}
            autoComplete="name"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-email">{t.auth.emailLabel}</Label>
          <Input
            id="reg-email"
            type="email"
            required
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            placeholder={t.auth.emailPlaceholder}
            autoComplete="email"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reg-password">{t.auth.passwordLabel}</Label>
          <Input
            id="reg-password"
            type="password"
            required
            minLength={8}
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            placeholder={t.auth.passwordPlaceholder}
            autoComplete="new-password"
          />
          <p className="text-xs text-muted-foreground">{t.auth.passwordHint}</p>
        </div>

        <Button type="submit" className="w-full" disabled={processing}>
          {processing ? t.common.loading : t.auth.registerButton}
        </Button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">
        {t.auth.hasAccount}{' '}
        <Link href={APP_ROUTES.login} className="font-medium text-primary hover:underline">
          {t.auth.loginButton}
        </Link>
      </div>
    </AuthLayout>
  );
}
