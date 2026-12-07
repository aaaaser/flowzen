<?php

namespace App\Policies;

use App\Models\User;
use App\Models\Workspace;
use App\Models\WorkspaceMember;

class WorkspacePolicy
{
    public function view(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'workspace.view');
    }

    public function update(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'workspace.update');
    }

    public function archive(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'workspace.archive');
    }

    public function delete(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'workspace.delete');
    }

    public function inviteMember(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'member.invite');
    }

    public function manageMembers(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'member.manage');
    }

    public function createProject(User $user, Workspace $workspace): bool
    {
        return $this->hasPermission($user, $workspace, 'project.create');
    }

    protected function hasPermission(User $user, Workspace $workspace, string $permissionCode): bool
    {
        $membership = WorkspaceMember::query()
            ->where('workspace_id', $workspace->id)
            ->where('user_id', $user->id)
            ->with('role.permissions')
            ->first();

        if (! $membership || ! $membership->role) {
            return false;
        }

        return $membership->role->permissions->contains('code', $permissionCode);
    }
}
