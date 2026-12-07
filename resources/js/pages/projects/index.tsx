import { Head } from '@inertiajs/react';
import { FolderKanban } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { useTranslation } from '@/hooks/useTranslation';
import { AppLayout } from '@/layouts/app-layout';

export default function ProjectsPage() {
  const { t } = useTranslation();

  return (
    <AppLayout breadcrumb={t.nav.projects}>
      <Head title={t.nav.projects} />
      <EmptyState
        icon={FolderKanban}
        title={t.placeholders.projectsTitle}
        description={t.placeholders.projectsDesc}
        meta={t.common.comingSoonPhase}
      />
    </AppLayout>
  );
}
