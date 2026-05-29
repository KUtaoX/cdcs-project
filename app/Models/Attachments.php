<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Attachment extends Model
{
    protected $table = 'Attachments';

    protected $fillable = [
        'register_id',
        'respond',
        'file_name',
        'file_url',
    ];
}