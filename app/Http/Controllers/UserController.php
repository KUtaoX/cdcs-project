<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\User;
use App\Models\UserPermission;

class UserController extends Controller
{
    public function index()
    {
        // ดึงข้อมูล users + userpermission
        $users = User::leftJoin('user_permissions', 'users.id', '=', 'user_permissions.user_id')
            ->select(
                'users.id',
                'users.name',
                'users.email',
                'user_permissions.admin',
                'user_permissions.insider',
                'user_permissions.outsider',
            )
            ->get()
            ->map(function ($u) {

                // รวม role ที่เป็น true
                $roles = [];

                if ($u->admin) $roles[] = 'admin';
                if ($u->insider) $roles[] = 'insider';
                if ($u->outsider) $roles[] = 'outsider';

                // เพิ่ม field role สำหรับส่งไปหน้า React
                $u->role = implode(', ', $roles);

                return $u;
            });

        return Inertia::render('Users', [
            'users' => $users,
        ]);
    }

    public function create()
    {
        return Inertia::render('Adduser'); 
    }

    public function validateUserRole(Request $request, $id)
    {
        // Only admins can change roles/permissions
        $current = Auth::user();
        $currentPerm = UserPermission::where('user_id', $current->id)->first();
        if (!$currentPerm || !$currentPerm->admin) {
            abort(403, 'Unauthorized');
        }

        // Ensure target user exists
        $user = User::findOrFail($id);

        // Validate incoming permission flags (all optional, boolean)
        $validated = $request->validate([
            'admin'       => 'sometimes|boolean',
            'user'        => 'sometimes|boolean',
            'mailIn'      => 'sometimes|boolean',
            'mailOut'     => 'sometimes|boolean',
            'mailDwg'     => 'sometimes|boolean',
            'canAdd'      => 'sometimes|boolean',
            'canDelete'   => 'sometimes|boolean',
            'insider'     => 'sometimes|boolean',
            'outsider'    => 'sometimes|boolean',
            'confidential'=> 'sometimes|boolean',
        ]);

        // Normalize boolean values and update/create permissions
        $attributes = [
            'admin'        => isset($validated['admin'])        ? (bool)$validated['admin']        : false,
            'user'         => isset($validated['user'])         ? (bool)$validated['user']         : false,
            'mailIn'       => isset($validated['mailIn'])       ? (bool)$validated['mailIn']       : false,
            'mailOut'      => isset($validated['mailOut'])      ? (bool)$validated['mailOut']      : false,
            'mailDwg'      => isset($validated['mailDwg'])      ? (bool)$validated['mailDwg']      : false,
            'canAdd'       => isset($validated['canAdd'])       ? (bool)$validated['canAdd']       : false,
            'canDelete'    => isset($validated['canDelete'])    ? (bool)$validated['canDelete']    : false,
            'insider'      => isset($validated['insider'])      ? (bool)$validated['insider']      : false,
            'outsider'     => isset($validated['outsider'])     ? (bool)$validated['outsider']     : false,
            'confidential' => isset($validated['confidential']) ? (bool)$validated['confidential'] : false,
        ];

        UserPermission::updateOrCreate(
            ['user_id' => $user->id],
            array_merge(['user_id' => $user->id], $attributes)
        );

        return redirect()->back()->with('success', 'User permissions validated and updated.');
    }
}
