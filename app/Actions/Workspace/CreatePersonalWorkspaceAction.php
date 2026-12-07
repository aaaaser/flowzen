<?php

namespace App\Actions\Workspace;

use App\Models\ActivityLog;
use App\Models\Role;
use App\Models\User;
use App\Models\Workspace;
use App\Models\WorkspaceMember;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class CreatePersonalWorkspaceAction
{
    public function execute(User $user): Workspace
    {
        return DB::transaction(function () use ($user) {
            $firstName = Str::of($user->name)->explode(' ')->first() ?: $user->name;
            $locale = $user->locale ?: 'id';

            $workspaceName = $locale === 'id'
                ? "Ruang Kerja {$firstName}"
                : "{$firstName}'s Workspace";

            $workspace = Workspace::create([
                'name' => $workspaceName,
                'slug' => Str::slug($firstName).'-'.Str::lower(Str::random(6)),
                'type' => 'personal',
                'owner_id' => $user->id,
                'description' => $locale === 'id'
                    ? 'Workspace pribadi untuk mengatur proyek dan tugas harian Anda.'
                    : 'Personal workspace to organize your projects and daily tasks.',
                'is_archived' => false,
            ]);

            $ownerRole = Role::where('name', 'owner')->firstOrFail();

            WorkspaceMember::create([
                'workspace_id' => $workspace->id,
                'user_id' => $user->id,
                'role_id' => $ownerRole->id,
                'joined_at' => now(),
            ]);

            ActivityLog::create([
                'workspace_id' => $workspace->id,
                'actor_id' => $user->id,
                'action' => 'workspace.created',
                'target_type' => 'workspace',
                'target_id' => $workspace->id,
                'metadata' => ['type' => 'personal'],
                'created_at' => now(),
            ]);

            return $workspace;
        });
    }
}
