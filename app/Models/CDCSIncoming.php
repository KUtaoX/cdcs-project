<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CDCSIncoming extends Model
{
    use HasFactory;

    protected $table = 'ShowGrid';
    public $timestamps = false;

    protected $fillable = [
        'RegisterID',
        'IssuedDate',
        'DocFrom',
        'DocTo',
        'Attention_from',
        'Attention_to',
        'DocSubject',
        'Submission_No',
        'Revision',
        'DocStatus',
        'Duration_Date',
        'Receive_Date',
        'DocCategory',
        'DocObjective',
        'CrossRef',
        'ReferTo',
        'ResponseToDocument',
        'ShowResponsed',
        'ShowDocCode',
        'ShowTransmittalNo',
        'CSC_Response',
        'InformTo',
        'RegDate',
        'Remark',
        'ShowContract', 
        'ShowDocCat',
        'PdfPath',    
    ];
}

