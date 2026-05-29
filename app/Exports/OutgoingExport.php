<?php

namespace App\Exports;

use App\Models\CDCSOutgoing;
use Illuminate\Support\Collection;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class OutgoingExport implements FromCollection, WithHeadings
{
    protected $type;
    protected $keyword;
    protected $field;

    public function __construct($type, $keyword, $field)
    {
        $this->type = $type;
        $this->keyword = $keyword;
        $this->field = $field;
    }

    public function collection(): Collection
    {
        $query = CDCSOutgoing::query();

        // S1 / S2 
        if ($this->type) {
            $query->where('RegisterID', 'LIKE', "PLS{$this->type}-%");
        }

        //  search keyword
        if ($this->keyword) {
            $query->where(function ($q) {
                $q->where('RegisterID', 'LIKE', "%{$this->keyword}%")
                  ->orWhere('DocSubject', 'LIKE', "%{$this->keyword}%")
                  ->orWhere('DocFrom', 'LIKE', "%{$this->keyword}%")
                  ->orWhere('DocTo', 'LIKE', "%{$this->keyword}%")
                  ->orWhere('ShowDocCode', 'LIKE', "%{$this->keyword}%")
                  ->orWhere('Remark', 'LIKE', "%{$this->keyword}%");
            });
        }

        return $query->orderBy('IssuedDate', 'desc')->get([
            'RegisterID',
            'IssuedDate',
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
        ]);
    }

    public function headings(): array
    {
        return [
            'Register ID',
            'Issued Date',
            'From',
            'To',
            'Subject',
            'Status',
            'Refer To',
            'Response To',
            'Responded By',
            'Document Code',
            'Transmittal No',
            'Inform To',
            'Remark',
        ];
    }
}
