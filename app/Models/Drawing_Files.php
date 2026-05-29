<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Drawing_Files extends Model
{
    protected $table = 'drawing_files';

    protected $fillable = [
        'status',
        'dwg_no',
        'revision',
        'file_type',
        'Submission_No',
        'SubmissionRevision',
        'file_name',
        'file_url',
    ];
}