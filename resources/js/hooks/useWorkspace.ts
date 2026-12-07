import { usePage, router } from '@inertiajs/react';
import type { SharedPageProps } from '@/types';

export function useWorkspace() {
  const { props } = usePage<SharedPageProps>();

  const switchWorkspace = (workspaceId: string) => {
    router.post(`/workspaces/${workspaceId}/switch`, {}, { preserveScroll: true });
  };

  return {
    workspaces: props.workspaces,
    activeWorkspace: props.activeWorkspace,
    switchWorkspace,
  };
}
