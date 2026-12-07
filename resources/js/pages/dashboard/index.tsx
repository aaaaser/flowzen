import { Head, Link, usePage } from '@inertiajs/react';
import { Activity, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { APP_ROUTES } from '@/constants/navigation';
import { useTranslation } from '@/hooks/useTranslation';
import { AppLayout } from '@/layouts/app-layout';
import type { ActivityLogItem, DashboardStats, SharedPageProps } from '@/types';
import { formatDate, formatDateTime, formatNumber } from '@/utils/formatDate';

export default function DashboardPage({
  stats,
  activities,
}: {
  stats: DashboardStats;
  activities: ActivityLogItem[];
}) {
  const { props } = usePage<SharedPageProps>();
  const user = props.auth.user;
  const activeWorkspace = props.activeWorkspace;
  const { locale, t } = useTranslation();

  const statsItems = [
    { label: t.dashboard.stats.totalProjects, value: stats?.totalProjects ?? 0 },
    { label: t.dashboard.stats.totalTasks, value: stats?.totalTasks ?? 0 },
    { label: t.dashboard.stats.completedTasks, value: stats?.completedTasks ?? 0 },
    { label: t.dashboard.stats.inProgressTasks, value: stats?.inProgressTasks ?? 0 },
    { label: t.dashboard.stats.overdueTasks, value: stats?.overdueTasks ?? 0 },
  ];

  const hasProfileDetails = Boolean(user?.jobTitle || user?.avatarUrl);

  return (
    <AppLayout breadcrumb={t.nav.dashboard}>
      <Head title={t.nav.dashboard} />

      <div className="space-y-8">
        <div className="space-y-1">
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {t.dashboard.welcome} {user?.name}
          </h1>
          <p className="text-sm text-muted-foreground">{t.dashboard.subtitle}</p>
        </div>

        <section className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {statsItems.map((item) => (
            <Card key={item.label} className="p-5">
              <p className="text-xs font-medium text-muted-foreground">{item.label}</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-foreground tabular-nums">
                {formatNumber(item.value, locale)}
              </p>
            </Card>
          ))}
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Card>
              <CardHeader>
                <CardTitle>{t.dashboard.gettingStartedTitle}</CardTitle>
                <CardDescription>{t.dashboard.gettingStartedDesc}</CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-border">
                <div className="flex items-start justify-between gap-4 py-4 first:pt-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      <span>{t.dashboard.step1Title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{t.dashboard.step1Desc}</p>
                  </div>
                  <span className="shrink-0 text-xs font-medium text-success">{t.dashboard.step1Done}</span>
                </div>

                <div className="flex items-start justify-between gap-4 py-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      {hasProfileDetails ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-success" />
                      ) : (
                        <span className="h-4 w-4 shrink-0 rounded-full border border-input" />
                      )}
                      <span>{t.dashboard.step2Title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{t.dashboard.step2Desc}</p>
                  </div>
                  <Button variant="outline" size="sm" asChild className="shrink-0">
                    <Link href={APP_ROUTES.accountSettings}>
                      <span>{t.dashboard.step2Action}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>

                <div className="flex items-start justify-between gap-4 py-4 last:pb-0">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                      <span>{t.dashboard.step3Title}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{t.dashboard.step3Desc}</p>
                  </div>
                  <Button variant="outline" size="sm" asChild className="shrink-0">
                    <Link href={APP_ROUTES.accountSettings}>
                      <span>{t.dashboard.step3Action}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>{t.dashboard.roadmapTitle}</CardTitle>
                <CardDescription className="leading-relaxed">{t.dashboard.roadmapDesc}</CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {activeWorkspace && (
              <Card>
                <CardHeader>
                  <CardTitle>{t.dashboard.workspaceOverviewTitle}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                  <dl className="divide-y divide-border">
                    <div className="flex items-center justify-between py-2.5 first:pt-0">
                      <dt className="text-muted-foreground">{t.dashboard.workspaceTypeLabel}</dt>
                      <dd className="font-medium text-foreground">
                        {activeWorkspace.type === 'team' ? t.common.team : t.common.personal}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-muted-foreground">{t.dashboard.workspaceRoleLabel}</dt>
                      <dd className="font-medium text-foreground">
                        {locale === 'id' ? activeWorkspace.roleLabelId : activeWorkspace.roleLabelEn}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5">
                      <dt className="text-muted-foreground">{t.dashboard.workspaceSlugLabel}</dt>
                      <dd className="font-mono text-xs text-foreground">{activeWorkspace.slug}</dd>
                    </div>
                    <div className="flex items-center justify-between py-2.5 last:pb-0">
                      <dt className="text-muted-foreground">{t.dashboard.workspaceCreatedLabel}</dt>
                      <dd className="text-foreground tabular-nums">
                        {formatDate(activeWorkspace.createdAt, locale)}
                      </dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle>{t.dashboard.recentActivityTitle}</CardTitle>
              </CardHeader>
              <CardContent>
                {!activities?.length ? (
                  <div className="flex items-center gap-2.5 py-4 text-sm text-muted-foreground">
                    <Activity className="h-4 w-4 shrink-0" />
                    <span>{t.dashboard.recentActivityEmpty}</span>
                  </div>
                ) : (
                  <ul className="divide-y divide-border">
                    {activities.map((item) => (
                      <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                        <p className="text-sm text-foreground">
                          <span className="font-medium">{item.actorName || user?.name}</span>{' '}
                          <span className="text-muted-foreground">
                            {item.action === 'workspace.created'
                              ? t.dashboard.activityWorkspaceCreated
                              : item.action}
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-muted-foreground tabular-nums">
                          {formatDateTime(item.createdAt, locale)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
