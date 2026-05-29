<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\UserPermission;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class UserPermissionController extends Controller
{
    // แสดงหน้าจัดการผู้ใช้และสิทธิ์
    public function index()
    {
        // โหลดผู้ใช้ทั้งหมด
        $users = User::select('id', 'name', 'email')->get();

        // โหลดสิทธิ์ทั้งหมดและ map ตาม user_id
        $permissions = UserPermission::all()->keyBy('user_id')->map(function ($p) {
            return [
                'mailIn' => (bool)$p->mail_in,
                'mailOut' => (bool)$p->mail_out,
                'mailDwg' => (bool)$p->mail_dwg,
                'canAdd' => (bool)$p->can_add,
                'canDelete' => (bool)$p->can_delete,
                'confidential' => (bool)$p->confidential,
                'admin' => (bool)$p->admin,
                'user' => (bool)$p->user,
                'insider' => (bool)$p->insider,
                'outsider' => (bool)$p->outsider,
            ];
        });

        return Inertia::render('UserAccount', [
            'users' => $users,
            'permissions' => $permissions,
        ]);
    }

    // อัปเดตสิทธิ์ผู้ใช้จาก React
    public function update(Request $request)
    {
        $data = $request->validate([
            'permissions' => 'required|array',
            'permissions.*.id' => 'required|integer|exists:users,id',
            'permissions.*.mailIn' => 'boolean',
            'permissions.*.mailOut' => 'boolean',
            'permissions.*.mailDwg' => 'boolean',
            'permissions.*.canAdd' => 'boolean',
            'permissions.*.canDelete' => 'boolean',
            'permissions.*.confidential' => 'boolean',
            'permissions.*.admin' => 'boolean',
            'permissions.*.user' => 'boolean',
            'permissions.*.insider' => 'boolean',
            'permissions.*.outsider' => 'boolean',
        ]);

        foreach ($data['permissions'] as $item) {
            DB::table('user_permissions')
                ->updateOrInsert(
                    ['user_id' => $item['id']],
                    [
                        'mail_in' => (bool)($item['mailIn'] ?? false),
                        'mail_out' => (bool)($item['mailOut'] ?? false),
                        'mail_dwg' => (bool)($item['mailDwg'] ?? false),
                        'can_add' => (bool)($item['canAdd'] ?? false),
                        'can_delete' => (bool)($item['canDelete'] ?? false),
                        'confidential' => (bool)($item['confidential'] ?? false),
                        'admin' => (bool)($item['admin'] ?? false),
                        'user' => (bool)($item['user'] ?? false),
                        'insider' => (bool)($item['insider'] ?? false),
                        'outsider' => (bool)($item['outsider'] ?? false),
                    ]
                );
        }

        return back()->with('success', 'Permissions updated successfully!');
    }
}
