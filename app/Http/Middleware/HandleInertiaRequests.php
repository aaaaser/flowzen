<?php

namespace App\Http\Middleware;

use App\Services\Workspace\WorkspaceOverviewService;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function __construct(
        protected WorkspaceOverviewService $workspaceOverviewService
    ) {}

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $user = $request->user();
        $workspaces = $user ? $this->workspaceOverviewService->getWorkspacesForUser($user) : collect();

        $activeWorkspaceId = $request->session()->get('active_workspace_id');
        $activeWorkspace = $workspaces->firstWhere('id', $activeWorkspaceId) ?? $workspaces->first();

        return [
            ...parent::share($request),
            'auth' => [
                'user' => $user ? [
                    'id' => $user->id,
                    'name' => $user->name,
                    'email' => $user->email,
                    'avatarUrl' => $user->avatar_url,
                    'jobTitle' => $user->job_title,
                    'bio' => $user->bio,
                    'locale' => $user->locale,
                    'theme' => $user->theme,
                    'createdAt' => $user->created_at?->toIso8601String(),
                    'updatedAt' => $user->updated_at?->toIso8601String(),
                ] : null,
            ],
            'workspaces' => $workspaces->all(),
            'activeWorkspace' => $activeWorkspace,
            'locale' => app()->getLocale(),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
