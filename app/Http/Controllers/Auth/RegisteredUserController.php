<?php

namespace App\Http\Controllers\Auth;

use App\Actions\Workspace\CreatePersonalWorkspaceAction;
use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class RegisteredUserController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('auth/register');
    }

    public function store(RegisterRequest $request, CreatePersonalWorkspaceAction $createPersonalWorkspace): RedirectResponse
    {
        $user = DB::transaction(function () use ($request, $createPersonalWorkspace) {
            $user = User::create([
                'name' => $request->string('name')->toString(),
                'email' => $request->string('email')->lower()->toString(),
                'password' => $request->string('password')->toString(),
                'locale' => $request->input('locale', 'id'),
                'theme' => 'light',
            ]);

            $workspace = $createPersonalWorkspace->execute($user);
            $request->session()->put('active_workspace_id', $workspace->id);

            return $user;
        });

        Auth::login($user);

        return redirect()->route('dashboard');
    }
}
