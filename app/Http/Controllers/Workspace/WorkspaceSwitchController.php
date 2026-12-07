<?php

namespace App\Http\Controllers\Workspace;

use App\Http\Controllers\Controller;
use App\Models\Workspace;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class WorkspaceSwitchController extends Controller
{
    public function __invoke(Request $request, Workspace $workspace): RedirectResponse
    {
        Gate::authorize('view', $workspace);

        $request->session()->put('active_workspace_id', $workspace->id);

        return back();
    }
}
