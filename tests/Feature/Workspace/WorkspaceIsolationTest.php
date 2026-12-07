<?php

namespace Tests\Feature\Workspace;

use App\Actions\Workspace\CreatePersonalWorkspaceAction;
use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class WorkspaceIsolationTest extends TestCase
{
    use RefreshDatabase;

    public function test_user_cannot_switch_to_another_users_workspace(): void
    {
        $this->seed(RoleAndPermissionSeeder::class);

        $owner = User::factory()->create();
        $intruder = User::factory()->create();

        $workspace = app(CreatePersonalWorkspaceAction::class)->execute($owner);

        $response = $this->actingAs($intruder)
            ->post("/workspaces/{$workspace->id}/switch");

        $response->assertForbidden();
    }
}
