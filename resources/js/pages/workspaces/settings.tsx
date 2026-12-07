import { Head } from '@inertiajs/react';
import { Settings2 } from 'lucide-react';
import { EmptyState } from '@/components/ui/empty-state';
import { useTranslation } from '@/hooks/useTranslation';
import { AppLayout } from '@/layouts/app-layout';

export default function WorkspaceSettingsPage() {
  const { t } = useTranslation();

  return (
    <AppLayout breadcrumb={t.nav.workspaceSettings}>
      <Head title={t.nav.workspaceSettings} />
      <EmptyState
        icon={Settings2}
        title={t.placeholders.workspaceSettingsTitle}
        description={t.placeholders.workspaceSettingsDesc}
        meta={t.common.comingSoonPhase}
      />
    </AppLayout>
  );
}
