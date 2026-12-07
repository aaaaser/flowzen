import { Head } from '@inertiajs/react';
import { BarChart3 } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { useTranslation } from '@/hooks/useTranslation';
import { AppLayout } from '@/layouts/app-layout';

export default function ReportsPage() {
  const { t } = useTranslation();

  return (
    <AppLayout breadcrumb={t.nav.reports}>
      <Head title={t.nav.reports} />
      <EmptyState
        icon={BarChart3}
        title={t.placeholders.reportsTitle}
        description={t.placeholders.reportsDesc}
        meta={t.common.comingSoonPhase}
      />
    </AppLayout>
  );
}
