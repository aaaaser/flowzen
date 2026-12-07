import { Briefcase, Check, ChevronsUpDown, User } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { useWorkspace } from '@/hooks/useWorkspace';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function WorkspaceSwitcher() {
  const { workspaces, activeWorkspace, switchWorkspace } = useWorkspace();
  const { locale, t } = useTranslation();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex w-full items-center justify-between gap-2 rounded-md border border-border bg-background px-3 py-2 text-left transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer"
        >
          <div className="min-w-0 flex items-center gap-2.5">
            <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-primary/10 text-primary">
              {activeWorkspace?.type === 'team' ? (
                <Briefcase className="h-3.5 w-3.5" />
              ) : (
                <User className="h-3.5 w-3.5" />
              )}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">
                {activeWorkspace?.name || 'FLOWZEN'}
              </p>
              <p className="truncate text-xs text-muted-foreground">
                {activeWorkspace?.type === 'team' ? t.common.team : t.common.personal}
                {activeWorkspace && (
                  <>
                    {' · '}
                    {locale === 'id' ? activeWorkspace.roleLabelId : activeWorkspace.roleLabelEn}
                  </>
                )}
              </p>
            </div>
          </div>
          <ChevronsUpDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60">
        <DropdownMenuLabel>{t.nav.workspacesGroup}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {workspaces.map((ws) => (
          <DropdownMenuItem
            key={ws.id}
            onSelect={() => switchWorkspace(ws.id)}
            className="justify-between"
          >
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{ws.name}</p>
              <p className="truncate text-xs text-muted-foreground">
                {ws.type === 'team' ? t.common.team : t.common.personal} ·{' '}
                {locale === 'id' ? ws.roleLabelId : ws.roleLabelEn}
              </p>
            </div>
            {ws.id === activeWorkspace?.id && <Check className="h-4 w-4 shrink-0 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
