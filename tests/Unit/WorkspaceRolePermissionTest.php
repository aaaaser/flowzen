<?php

namespace Tests\Unit;

use App\Models\Role;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WorkspaceRolePermissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_viewer_role_has_read_only_permissions(): void
    {
        $this->seed(RoleAndPermissionSeeder::class);

        $viewer = Role::where('name', 'viewer')->with('permissions')->firstOrFail();
        $codes = $viewer->permissions->pluck('code')->all();

        $this->assertContains('workspace.view', $codes);
        $this->assertNotContains('workspace.delete', $codes);
        $this->assertNotContains('task.create', $codes);
    }
}
