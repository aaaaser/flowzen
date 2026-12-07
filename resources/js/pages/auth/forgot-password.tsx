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

export default function ForgotPasswordPage() {
  const { props } = usePage<SharedPageProps>();
  const { t } = useTranslation();
  const { data, setData, post, processing, errors } = useForm({
    email: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    post(APP_ROUTES.forgotPassword);
  };

  return (
    <AuthLayout title={t.auth.forgotTitle} subtitle={t.auth.forgotSubtitle}>
      <Head title={t.auth.forgotTitle} />

      {props.flash.success && (
        <div
          role="status"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-success/40 bg-success/10 px-3.5 py-3 text-sm text-success"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{props.flash.success}</span>
        </div>
      )}

      {errors.email && (
        <div
          role="alert"
          className="mb-5 flex items-start gap-2.5 rounded-md border border-destructive/40 bg-destructive/10 px-3.5 py-3 text-sm text-destructive"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{errors.email}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="forgot-email">{t.auth.emailLabel}</Label>
          <Input
            id="forgot-email"
            type="email"
            required
            value={data.email}
            onChange={(e) => setData('email', e.target.value)}
            placeholder={t.auth.emailPlaceholder}
            autoComplete="email"
          />
        </div>

        <Button type="submit" className="w-full" disabled={processing}>
          {processing ? t.common.loading : t.auth.forgotButton}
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
