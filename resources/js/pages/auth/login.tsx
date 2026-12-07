import * as React from 'react';
import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_ROUTES } from '@/constants/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { AuthLayout } from '@/layouts/auth-layout';
import type { SharedPageProps } from '@/types';

export default function LoginPage() {
  const { props } = usePage<SharedPageProps>();
  const { t } = useTranslation();
  const { data, setData, post, processing, errors } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(APP_ROUTES.login);
  };

  return (
    <AuthLayout title={t.auth.loginTitle} subtitle={t.auth.loginSubtitle}>
      <Head title={t.auth.loginTitle} />

      {props.flash.success && (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-success/40 bg-success/10 px-3.5 py-3 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{props.flash.success}</span>
        </div>
      )}

      {(errors.email || errors.password) && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errors.email || errors.password}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="login-email">{t.auth.emailLabel}</Label>
          <Input
            id="login-email"
            type="email"
            required
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            placeholder={t.auth.emailPlaceholder}
            autoComplete="email"
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="login-password">{t.auth.passwordLabel}</Label>
            <Link
              href={APP_ROUTES.forgotPassword}
              className="text-xs font-medium text-primary hover:underline"
            >
              {t.auth.forgotLink}
            </Link>
          </div>
          <Input
            id="login-password"
            type="password"
            required
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            placeholder={t.auth.passwordPlaceholder}
            autoComplete="current-password"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer select-none">
          <input
            type="checkbox"
            checked={data.remember}
            onChange={(e) => setData('remember', e.target.checked)}
            className="h-4 w-4 rounded border-input accent-primary"
          />
          <span>{t.auth.rememberMe}</span>
        </label>

        <Button type="submit" className="w-full" disabled={processing}>
          {processing ? t.common.loading : t.auth.loginButton}
        </Button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">
        {t.auth.noAccount}{' '}
        <Link href={APP_ROUTES.register} className="font-medium text-primary hover:underline">
          {t.auth.createAccountLink}
        </Link>
      </div>
    </AuthLayout>
  );
}
