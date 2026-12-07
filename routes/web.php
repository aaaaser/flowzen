<?php

use App\Http\Controllers\DashboardController;
use App\Http\Controllers\Settings\PasswordController;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\Settings\SessionController;
use App\Http\Controllers\Workspace\WorkspaceSwitchController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return auth()->check()
        ? redirect()->route('dashboard')
        : redirect()->route('login');
});

Route::middleware('auth')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');
    Route::post('/workspaces/{workspace}/switch', WorkspaceSwitchController::class)->name('workspaces.switch');

    // Navigation placeholders for upcoming phases (Phase 2-7)
    Route::get('/projects', fn () => Inertia::render('projects/index'))->name('projects.index');
    Route::get('/tasks', fn () => Inertia::render('tasks/index'))->name('tasks.index');
    Route::get('/reports', fn () => Inertia::render('reports/index'))->name('reports.index');
    Route::get('/workspace/settings', fn () => Inertia::render('workspaces/settings'))->name('workspaces.settings');

    // Profile & Account Settings
    Route::get('/settings', [ProfileController::class, 'edit'])->name('settings.edit');
    Route::patch('/settings/profile', [ProfileController::class, 'update'])->name('settings.profile.update');
    Route::patch('/settings/preferences', [ProfileController::class, 'updatePreferences'])->name('settings.preferences.update');
    Route::post('/settings/avatar', [ProfileController::class, 'updateAvatar'])->name('settings.avatar.update');
    Route::put('/settings/password', [PasswordController::class, 'update'])->name('settings.password.update');
    Route::delete('/settings/sessions/{sessionId}', [SessionController::class, 'destroy'])->name('settings.sessions.destroy');
});

require __DIR__.'/auth.php';
