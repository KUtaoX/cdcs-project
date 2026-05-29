<?php

namespace App\Exports;

use Illuminate\Support\Facades\DB;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class DrawingsExport implements FromCollection, WithHeadings
{
    protected $request;

    public function __construct($request)
    {
        $this->request = $request;
    }

    public function collection()
    {
        return DB::table('DrawingReg')
            ->select(
                'Status',
                'Dwg_no',
                'Revision',
                'Title',
                'SubmissionNo',
                'SubmissionRevision'
            )
            ->get();
    }

    public function headings(): array
    {
        return [
            'Status',
            'Drawing No',
            'Revision',
            'Title',
            'Submission No',
            'Submission Revision'
        ];
    }
}