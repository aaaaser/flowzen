<?php

namespace App\Http\Controllers;

use App\Models\Workspace;
use App\Services\Workspace\WorkspaceOverviewService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __construct(
        protected WorkspaceOverviewService $workspaceOverviewService
    ) {}

    public function index(Request $request): Response
    {
        $user = $request->user();
        $activeWorkspaceId = $request->session()->get('active_workspace_id');

        $workspace = $activeWorkspaceId
            ? Workspace::find($activeWorkspaceId)
            : $user->workspaces()->first();

        $stats = [
            'totalProjects' => 0,
            'totalTasks' => 0,
            'completedTasks' => 0,
            'inProgressTasks' => 0,
            'overdueTasks' => 0,
        ];
        $activities = [];

        if ($workspace) {
            Gate::authorize('view', $workspace);
            $stats = $this->workspaceOverviewService->getDashboardStats($workspace);
            $activities = $this->workspaceOverviewService->getRecentActivities($workspace);
        }

        return Inertia::render('dashboard/index', [
            'stats' => $stats,
            'activities' => $activities,
        ]);
    }
}
