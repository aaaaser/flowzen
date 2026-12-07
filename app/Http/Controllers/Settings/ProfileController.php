<?php

namespace App\Http\Controllers\Settings;

use App\Http\Controllers\Controller;
use App\Http\Requests\Settings\UpdatePreferencesRequest;
use App\Http\Requests\Settings\UpdateProfileRequest;
use App\Http\Requests\Settings\UploadAvatarRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(Request $request): Response
    {
        $currentSessionId = $request->session()->getId();

        $sessions = DB::table('sessions')
            ->where('user_id', $request->user()->id)
            ->orderByDesc('last_activity')
            ->get()
            ->map(fn ($session) => [
                'id' => $session->id,
                'userAgent' => $session->user_agent,
                'ipAddress' => $session->ip_address,
                'lastActiveAt' => date(DATE_ATOM, (int) $session->last_activity),
                'isCurrent' => $session->id === $currentSessionId,
            ]);

        return Inertia::render('settings/index', [
            'sessions' => $sessions,
        ]);
    }

    public function update(UpdateProfileRequest $request): RedirectResponse
    {
        $request->user()->update([
            'name' => $request->string('name')->toString(),
            'job_title' => $request->input('job_title'),
            'bio' => $request->input('bio'),
        ]);

        return back()->with('success', __('flowzen.profile_updated'));
    }

    public function updatePreferences(UpdatePreferencesRequest $request): RedirectResponse
    {
        $user = $request->user();
        $data = $request->validated();

        if (isset($data['locale'])) {
            $request->session()->put('locale', $data['locale']);
        }

        $user->update($data);

        return back()->with('success', __('flowzen.preferences_updated'));
    }

    public function updateAvatar(UploadAvatarRequest $request): RedirectResponse
    {
        $user = $request->user();
        $file = $request->file('avatar');
        $path = $file->store('avatars', 'public');

        if ($user->avatar_url && str_starts_with($user->avatar_url, '/storage/avatars/')) {
            Storage::disk('public')->delete(str_replace('/storage/', '', $user->avatar_url));
        }

        $user->update([
            'avatar_url' => '/storage/'.$path,
        ]);

        return back()->with('success', __('flowzen.avatar_updated'));
    }
}
