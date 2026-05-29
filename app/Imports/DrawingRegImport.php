<?php

namespace App\Imports;

use App\Models\DrawingReg;
use Maatwebsite\Excel\Concerns\ToModel;
use Maatwebsite\Excel\Concerns\WithHeadingRow;

class DrawingRegImport implements ToModel, WithHeadingRow
{
    protected $submissionNo;
    protected $revision;

    public function __construct($submissionNo, $revision)
    {
        $this->submissionNo = $submissionNo;
        $this->revision = $revision;
    }
    public function model(array $row)
    {
        if (empty($row['dwg_no'])) {
            return null;
        }

        if (
            empty($row['status']) &&
            empty($row['revision']) &&
            empty($row['title']) &&
            empty($row['submissionno']) &&
            empty($row['submissionrevision']) &&
            empty($row['transmittal'])
        ) {
            return null;
        }

        DrawingReg::updateOrCreate(
            [
                'Dwg_no'      => $row['dwg_no'],
                'SubmissionNo'=> $this->submissionNo,
                'SubmissionRevision' => $this->revision
            ],
            [
                'Status'             => $row['status'],
                'Revision'           => $row['revision'],
                'Title'              => $row['title'],
                'SubmissionNo'       => $this->submissionNo,
                'SubmissionRevision' => $this->revision,
                'Transmittal'        => $row['transmittal']
            ]
        );
        return null;
    }
}

