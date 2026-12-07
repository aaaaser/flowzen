<?php

namespace Tests\Feature\Auth;

use App\Models\User;
use Database\Seeders\RoleAndPermissionSeeder;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthenticationTest extends TestCase
{
    use RefreshDatabase;

    public function test_login_screen_can_be_rendered(): void
    {
        $response = $this->get('/login');
        $response->assertStatus(200);
    }

    public function test_users_can_register_and_receive_personal_workspace(): void
    {
        $this->seed(RoleAndPermissionSeeder::class);

        $response = $this->post('/register', [
            'name' => 'Nadia Kusuma',
            'email' => 'nadia@flowzen.test',
            'password' => 'Password123',
            'locale' => 'id',
        ]);

        $this->assertAuthenticated();
        $response->assertRedirect('/dashboard');

        $user = User::where('email', 'nadia@flowzen.test')->firstOrFail();
        $this->assertDatabaseHas('workspaces', [
            'owner_id' => $user->id,
            'type' => 'personal',
        ]);
    }
}
