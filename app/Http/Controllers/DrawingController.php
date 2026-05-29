<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Maatwebsite\Excel\Facades\Excel;
use App\Imports\DrawingRegImport;
use App\Services\DropboxService;
use App\Models\Transmittal;
use App\Exports\DrawingsExport;


class DrawingController extends Controller
{
    public function index(Request $request)
    {
        $perPage  = $request->input('perPage', 200);
        $status   = $request->input('status');
        $field    = $request->input('Dwg_no');
        $location = $request->input('location');
        $category = $request->input('category');
        $keyword  = $request->input('keyword');

        $query = DB::table('DrawingReg as d')
            ->leftJoin('drawing_files as f', function ($join) {
                $join->on('d.Dwg_no','=','f.dwg_no')
                    ->on('d.Revision','=','f.revision')
                    ->on('d.SubmissionNo','=','f.submission_no')
                    ->on('d.SubmissionRevision','=','f.SubmissionRevision')
                    ->where('f.file_type','pdf');
            });

        $query->select(
            'd.Status',
            'd.Dwg_no',
            'd.Revision',
            'd.Title',
            'd.SubmissionNo',
            'd.SubmissionRevision',
            'f.file_url'
        );

        if ($status) {
            $query->where('d.Status', $status);
        }

        if ($location && $category) {
            $query->where('d.Dwg_no', 'like', "_-{$location}-{$category}-%");
        } elseif ($location) {
            $query->where('d.Dwg_no', 'like', "_-{$location}-%");
        } elseif ($category) {
            $query->where('d.Dwg_no', 'like', "_-_-{$category}-%");
        }

        if ($keyword && $field) {
            $keywords = array_map('trim', explode(',', $keyword));

            $query->where(function ($q) use ($keywords, $field) {
                foreach ($keywords as $word) {
                    $q->orWhere("d.$field", 'like', "%$word%");
                }
            });
        }

        $drawings = $query
            ->orderBy('d.Dwg_no')
            ->paginate($perPage)
            ->withQueryString();

        return Inertia::render('Drawings', [
            'drawings' => $drawings
        ]);
    }

    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|mimes:xlsx,xls',
            'submission_no' => 'required',
            'revision' => 'required'
        ]);

        $submission_no = $request->submission_no;
        $revision = $request->revision;

        $startTime = now();

        Excel::import(new DrawingRegImport($submission_no, $revision), $request->file('file'));
        
        $importedData = DB::table('DrawingReg')
            ->orderBy('Dwg_no', 'desc')
            ->get();

        return redirect("/importData/$submission_no/$revision")
        ->with('success', 'Import Drawing สำเร็จ');
    }

    public function importPage($submission_no, $revision)
    {
        $data = DB::table('DrawingReg as d')
            ->leftJoin('drawing_files as f', function ($join) {
                $join->on('d.Dwg_no','=','f.dwg_no')
                    ->on('d.Revision','=','f.revision')
                    ->on('d.SubmissionNo','=','f.submission_no')
                    // ->on('d.SubmissionRevision','=','f.revision')
                    ->on('d.SubmissionRevision','=','f.SubmissionRevision')
                    ->where('f.file_type','pdf');
            })
            ->select(
                'd.Status',
                'd.Dwg_no',
                'd.Revision',
                'd.Title',
                'd.SubmissionNo',
                'd.SubmissionRevision',
                'f.file_url'
            )
            ->where('d.SubmissionNo', $submission_no)
            ->where('d.SubmissionRevision', $revision)
            ->get();

        return Inertia::render('importData', [
            'importedData' => $data,
            'submission_no' => $submission_no,
            'revision' => $revision,
        ]);
    }

    // public function uploadToDropbox(Request $request, DropboxService $dropbox)
    // {
    //     set_time_limit(300);

    //      $request->validate([
    //         'files.*' => 'required|file',
    //         'type' => 'required',
    //         'submission_no' => 'required',
    //         'revision' => 'required',
    //     ]);

    //     $files = $request->file('files');
    //     $type  = $request->type;
    //     $submissionNo = $request->submission_no;
    //     $submissionRevision = $request->revision;

    //     $errors = [];

    //     foreach ($files as $file) {

    //         $originalName = $file->getClientOriginalName();
    //         $filename = strtoupper(pathinfo($originalName, PATHINFO_FILENAME));

    //         // validate filename format
    //         if (!preg_match('/^[A-Z]-\d-[A-Z0-9]+-[A-Z0-9]+-\d+-\d+-[A-Z]$/', $filename)) {
    //             $errors[] = "Invalid format : $originalName";
    //             continue;
    //         }

    //         $parts = explode('-', $filename);

    //         $status = $parts[0];
    //         $revision = array_pop($parts);
    //         array_shift($parts);

    //         $dwgNo = implode('-', $parts);

    //         // duplicate check
    //         $exists = DB::table('drawing_files')
    //             ->where('dwg_no', $dwgNo)
    //             ->where('revision', $revision)
    //             ->where('file_type', $type)
    //             ->where('Submission_No', $submissionNo)
    //             ->where('SubmissionRevision', $submissionRevision)
    //             ->exists();

    //         if ($exists) {
    //             $errors[] = "Duplicate file : $originalName";
    //             continue;
    //         }

    //         // upload dropbox
    //         $result = $dropbox->upload(
    //             $type,
    //             $originalName,
    //             file_get_contents($file->getRealPath())
    //         );

    //         $link = $dropbox->createSharedLink($result['path_display']);

    //         $url = str_replace('?dl=0','?raw=0',$link);

    //         DB::table('drawing_files')->insert([
    //                 'status' => $status,
    //                 'dwg_no' => $dwgNo,
    //                 'revision' => $revision,
    //                 'file_type' => $type,
    //                 'file_name' => $originalName,
    //                 'file_url' => $url,
    //                 'Submission_No' => $submissionNo,
    //                 'SubmissionRevision' => $submissionRevision,
    //                 'created_at' => now(),
    //         ]);

    //     }

    //     if (!empty($errors)) {
    //         return back()->with('error', implode(' | ', $errors));
    //     }

    //     return back()->with('success','Upload success');
    // }
    public function uploadToDropbox(Request $request, DropboxService $dropbox)
    {
        set_time_limit(300);

        $request->validate([
            'files.*' => 'required|file',
            'type' => 'required',
            'submission_no' => 'required',
            'revision' => 'required',
        ]);

        $files = $request->file('files');
        $type  = $request->type;
        $submissionNo = $request->submission_no;
        $submissionRevision = $request->revision;

        $errors = [];
        $insertData = [];

        foreach ($files as $file) {

            $originalName = $file->getClientOriginalName();
            $filename = strtoupper(pathinfo($originalName, PATHINFO_FILENAME));

            // validate filename format
            if (!preg_match('/^[A-Z]-\d-[A-Z0-9]+-[A-Z0-9]+-\d+-\d+-[A-Z]$/', $filename)) {
                $errors[] = "Invalid format : $originalName";
                continue;
            }

            $parts = explode('-', $filename);

            $status = $parts[0];
            $revision = array_pop($parts);
            array_shift($parts);

            $dwgNo = implode('-', $parts);

            // duplicate check
            $exists = DB::table('drawing_files')
                ->where('dwg_no', $dwgNo)
                ->where('revision', $revision)
                ->where('file_type', $type)
                ->where('Submission_No', $submissionNo)
                ->where('SubmissionRevision', $submissionRevision)
                ->exists();

            if ($exists) {
                $errors[] = "Duplicate file : $originalName";
                continue;
            }

            try {
                // ใช้ stream (เร็วกว่า + ไม่กิน RAM)
                $stream = fopen($file->getRealPath(), 'r');

                $result = $dropbox->upload(
                    $type,
                    $originalName,
                    $stream
                );

                fclose($stream);

                // ใช้ temp link (เร็วกว่า shared link)
                $url = $dropbox->getTemporaryLink($result['path_display']);

                $insertData[] = [
                    'status' => $status,
                    'dwg_no' => $dwgNo,
                    'revision' => $revision,
                    'file_type' => $type,
                    'file_name' => $originalName,
                    'file_url' => $url,
                    'Submission_No' => $submissionNo,
                    'SubmissionRevision' => $submissionRevision,
                    'created_at' => now(),
                ];

            } catch (\Exception $e) {
                $errors[] = "Upload failed : $originalName";
            }
        }

        // insert ทีเดียว (เร็วกว่าเยอะ)
        if (!empty($insertData)) {
            DB::table('drawing_files')->insert($insertData);
        }

        if (!empty($errors)) {
            return back()->with('error', implode(' | ', $errors));
        }

        return back()->with('success', 'Upload success');
    }

    public function getPdfLink($dwgNo)
    {
        $file = DB::table('drawing_files')
            ->where('dwg_no', $dwgNo)
            ->where('file_type', 'pdf')
            ->first();

        if (!$file) {
            abort(404);
        }

        return redirect()->away($file->file_url);
    }

    public function create()
    {
        return inertia('Create');
    }

    public function store(Request $request)
    {
        $request->validate([
            'contract' => 'required',
            'letter_no' => 'required',
            'transmittal' => 'required',
            'revision' => 'required',
            'category' => 'required',
            'submission_no' => 'required',
            'subject' => 'required',
            'issue_date' => 'required|date',
        ]);

        Transmittal::create([
            'Contract'      => $request->contract,
            'Letter_number' => $request->letter_no,
            'Transmittal'   => $request->transmittal,
            'Revision'      => $request->revision,
            'Category'      => $request->category,
            'Submission_No'  => $request->submission_no,
            'Subject'       => $request->subject,
            'IssueDate'     => $request->issue_date,
        ]);

        return redirect('/RegisterDwg');
    }

    public function registerIndex(Request $request)
    {
        $query = Transmittal::query();

        // Contract
        if ($request->contract) {
            $query->where('Contract', $request->contract);
        }

        // Category
        if ($request->category) {
            $query->where('Category', $request->category);
        }

        // Keyword (search หลาย field)
        if ($request->keyword) {
            $keyword = $request->keyword;

            $query->where(function ($q) use ($keyword) {
                $q->where('Contract', 'like', "%{$keyword}%")
                ->orWhere('Submission_No', 'like', "%{$keyword}%")
                ->orWhere('Subject', 'like', "%{$keyword}%");
            });
        }

        $transmittals = $query
            ->select('Contract','Letter_number','Transmittal','Revision','Submission_No','Subject','IssueDate')
            ->orderBy('IssueDate', 'desc')
            ->get();

        return Inertia::render('RegisterDwg', [
            'transmittals' => $transmittals,
            'filters' => [
                'contract' => $request->contract,
                'category' => $request->category,
                'keyword' => $request->keyword,
            ],
        ])->withViewData([
            'url' => url('/RegisterDwg') 
        ]);
    }

    public function export(Request $request)
    {
        return Excel::download(
            new DrawingsExport($request),
            'drawings.xlsx'
        );
    }
}
