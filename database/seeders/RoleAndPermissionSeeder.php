<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RoleAndPermissionSeeder extends Seeder
{
    public function run(): void
    {
        DB::transaction(function () {
            $roles = [
                [
                    'name' => 'owner',
                    'label_id' => 'Pemilik',
                    'label_en' => 'Owner',
                    'description_id' => 'Kontrol penuh atas workspace, anggota, pengaturan, dan penghapusan.',
                    'description_en' => 'Full control over workspace, members, settings, and deletion.',
                    'hierarchy_level' => 100,
                ],
                [
                    'name' => 'admin',
                    'label_id' => 'Admin',
                    'label_en' => 'Admin',
                    'description_id' => 'Mengelola anggota, proyek, dan pengaturan workspace.',
                    'description_en' => 'Manage members, projects, and workspace settings.',
                    'hierarchy_level' => 80,
                ],
                [
                    'name' => 'project_manager',
                    'label_id' => 'Manajer Proyek',
                    'label_en' => 'Project Manager',
                    'description_id' => 'Mengelola proyek, board, tenggat waktu, dan tugas tim.',
                    'description_en' => 'Manage projects, boards, deadlines, and team tasks.',
                    'hierarchy_level' => 60,
                ],
                [
                    'name' => 'member',
                    'label_id' => 'Anggota',
                    'label_en' => 'Member',
                    'description_id' => 'Membuat dan memperbarui tugas serta berkolaborasi dalam proyek.',
                    'description_en' => 'Create and update tasks and collaborate inside projects.',
                    'hierarchy_level' => 40,
                ],
                [
                    'name' => 'viewer',
                    'label_id' => 'Pengamat',
                    'label_en' => 'Viewer',
                    'description_id' => 'Akses baca saja untuk memantau progres proyek dan laporan.',
                    'description_en' => 'Read-only access to monitor project progress and reports.',
                    'hierarchy_level' => 20,
                ],
            ];

            $permissions = [
                ['code' => 'workspace.view', 'description' => 'View workspace overview and details'],
                ['code' => 'workspace.update', 'description' => 'Update workspace name and settings'],
                ['code' => 'workspace.archive', 'description' => 'Archive or unarchive workspace'],
                ['code' => 'workspace.delete', 'description' => 'Delete workspace permanently'],
                ['code' => 'member.invite', 'description' => 'Invite new members to workspace'],
                ['code' => 'member.manage', 'description' => 'Change member roles or remove members'],
                ['code' => 'project.create', 'description' => 'Create new projects'],
                ['code' => 'project.update', 'description' => 'Update project details and settings'],
                ['code' => 'project.delete', 'description' => 'Delete or archive projects'],
                ['code' => 'task.create', 'description' => 'Create tasks'],
                ['code' => 'task.update', 'description' => 'Update and move tasks'],
                ['code' => 'task.delete', 'description' => 'Delete tasks'],
                ['code' => 'report.view', 'description' => 'View workspace reports and analytics'],
            ];

            foreach ($permissions as $perm) {
                Permission::updateOrCreate(['code' => $perm['code']], ['description' => $perm['description']]);
            }

            $allPermCodes = array_column($permissions, 'code');
            $matrix = [
                'owner' => $allPermCodes,
                'admin' => [
                    'workspace.view', 'workspace.update', 'workspace.archive',
                    'member.invite', 'member.manage',
                    'project.create', 'project.update', 'project.delete',
                    'task.create', 'task.update', 'task.delete', 'report.view',
                ],
                'project_manager' => [
                    'workspace.view', 'member.invite',
                    'project.create', 'project.update', 'project.delete',
                    'task.create', 'task.update', 'task.delete', 'report.view',
                ],
                'member' => ['workspace.view', 'task.create', 'task.update', 'report.view'],
                'viewer' => ['workspace.view', 'report.view'],
            ];

            foreach ($roles as $roleData) {
                $role = Role::updateOrCreate(['name' => $roleData['name']], $roleData);
                $permIds = Permission::whereIn('code', $matrix[$role->name])->pluck('id');
                $role->permissions()->sync($permIds);
            }
        });
    }
}
