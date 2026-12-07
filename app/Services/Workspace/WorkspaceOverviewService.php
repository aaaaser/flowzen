<?php

namespace App\Services\Workspace;

use App\Models\ActivityLog;
use App\Models\User;
use App\Models\Workspace;
use Illuminate\Support\Collection;

class WorkspaceOverviewService
{
    public function getWorkspacesForUser(User $user): Collection
    {
        return $user->workspaceMemberships()
            ->with(['workspace', 'role.permissions'])
            ->get()
            ->map(function ($membership) {
                $workspace = $membership->workspace;
                $role = $membership->role;

                return [
                    'id' => $workspace->id,
                    'name' => $workspace->name,
                    'slug' => $workspace->slug,
                    'type' => $workspace->type,
                    'description' => $workspace->description,
                    'isArchived' => (bool) $workspace->is_archived,
                    'role' => $role->name,
                    'roleLabelId' => $role->label_id,
                    'roleLabelEn' => $role->label_en,
                    'permissions' => $role->permissions->pluck('code')->values()->all(),
                    'memberCount' => $workspace->members()->count(),
                    'createdAt' => $workspace->created_at?->toIso8601String(),
                ];
            })
            ->values();
    }

    public function getDashboardStats(Workspace $workspace): array
    {
        return [
            'totalProjects' => 0,
            'totalTasks' => 0,
            'completedTasks' => 0,
            'inProgressTasks' => 0,
            'overdueTasks' => 0,
        ];
    }

    public function getRecentActivities(Workspace $workspace, int $limit = 12): array
    {
        return ActivityLog::query()
            ->where('workspace_id', $workspace->id)
            ->with('actor:id,name')
            ->orderByDesc('created_at')
            ->limit($limit)
            ->get()
            ->map(fn (ActivityLog $log) => [
                'id' => $log->id,
                'workspaceId' => $log->workspace_id,
                'actorId' => $log->actor_id,
                'actorName' => $log->actor?->name,
                'action' => $log->action,
                'targetType' => $log->target_type,
                'targetId' => $log->target_id,
                'createdAt' => $log->created_at?->toIso8601String(),
            ])
            ->all();
    }
}
