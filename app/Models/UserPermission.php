<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class UserPermission extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id', 'mail_in', 'mail_out', 'mail_dwg', 'can_add', 'can_delete', 'confidential', 'admin', 'user', 'insider', 'outsider',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    } 
}
