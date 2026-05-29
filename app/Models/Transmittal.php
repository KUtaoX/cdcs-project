<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Transmittal extends Model
{
    protected $table = 'Transmittals'; 

    public $timestamps = false; 

    protected $fillable = [
        'Contract',
        'Letter_number',
        'Transmittal',
        'Category',
        'Submission_No',
        'Revision',
        'Subject',
        'IssueDate',
        'Sheet',
        'Author',
        'Remark',
        'Subcontractor'
    ];
}
