<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class DrawingReg extends Model
{
    protected $table = 'DrawingReg';

    protected $primaryKey = 'Dwg_no'; 

    public $incrementing = false;    
    protected $keyType = 'string';    

    public $timestamps = false;  

    protected $fillable = [
        'Status',
        'Dwg_no',
        'Revision',
        'Title',
        'SubmissionNo',
        'SubmissionRevision',
        'Transmittal',
        'PDF_path',
    ];
}