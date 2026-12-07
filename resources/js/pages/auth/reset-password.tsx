import * as React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { APP_ROUTES } from '@/constants/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { AuthLayout } from '@/layouts/auth-layout';

export default function ResetPasswordPage({ token, email }: { token: string; email: string }) {
  const { t } = useTranslation();
  const { data, setData, post, processing, errors } = useForm({
    token: token || '',
    email: email || '',
    password: '',
    password_confirmation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(APP_ROUTES.resetPassword);
  };

  const firstError = errors.email || errors.password || errors.token;

  return (
    <AuthLayout title={t.auth.resetTitle} subtitle={t.auth.resetSubtitle}>
      <Head title={t.auth.resetTitle} />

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
          <Label htmlFor="reset-email">{t.auth.emailLabel}</Label>
          <Input
            id="reset-email"
            type="email"
            required
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            autoComplete="email"
          />
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reset-password">{t.auth.newPasswordLabel}</Label>
          <Input
            id="reset-password"
            type="password"
            required
            minLength={8}
            value={data.password}
            onChange={(e) => setData('password', e.target.value)}
            autoComplete="new-password"
          />
          <p className="text-xs text-muted-foreground">{t.auth.passwordHint}</p>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="reset-password-confirm">{t.auth.passwordConfirmLabel}</Label>
          <Input
            id="reset-password-confirm"
            type="password"
            required
            minLength={8}
            value={data.password_confirmation}
            onChange={(e) => setData('password_confirmation', e.target.value)}
            autoComplete="new-password"
          />
        </div>

        <Button type="submit" className="w-full" disabled={processing}>
          {processing ? t.common.loading : t.auth.resetButton}
        </Button>
      </form>

      <div className="mt-6 border-t border-border pt-5 text-center text-sm text-muted-foreground">
        <Link href={APP_ROUTES.login} className="font-medium text-foreground hover:underline">
          {t.auth.backToLogin}
        </Link>
      </div>
    </AuthLayout>
  );
}
