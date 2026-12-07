import { Head } from '@inertiajs/react';
import { CheckSquare } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { useTranslation } from '@/hooks/useTranslation';
import { AppLayout } from '@/layouts/app-layout';

export default function TasksPage() {
  const { t } = useTranslation();

  return (
    <AppLayout breadcrumb={t.nav.tasks}>
      <Head title={t.nav.tasks} />
      <EmptyState
        icon={CheckSquare}
        title={t.placeholders.tasksTitle}
        description={t.placeholders.tasksDesc}
        meta={t.common.comingSoonPhase}
      />
    </AppLayout>
  );
}
