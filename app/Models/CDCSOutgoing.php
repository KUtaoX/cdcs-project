<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CDCSOutgoing extends Model
{
    use HasFactory;

    protected $table = 'ShowGridOut';
    public $timestamps = false;

    protected $fillable = [
        'RegisterID',
        'IssuedDate',
        'Submission_No',
        'Revision',
        'From_Attention',
        'To_Attention',
        'Duration_Date',
        'DocFrom',
        'DocTo',
        'DocSubject',
        'DocStatus',
        'ReferTo',
        'ResponseToDocument',
        'ShowResponsed',
        'ShowDocCode',
        'ShowTransmittalNo',
        'InformTo',
        'Remark',
        'ShowContract', 
        'ShowDocCat', 
        'SentDate',   
    ];
}

