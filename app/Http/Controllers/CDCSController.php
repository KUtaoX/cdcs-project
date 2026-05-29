<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;
use App\Models\CDCSIncoming;
use App\Models\CDCSOutgoing;
use App\Exports\IncomingExport;
use App\Exports\OutgoingExport;
use Maatwebsite\Excel\Facades\Excel;
use App\Services\DropboxService;

class CDCSController extends Controller
{
    public function index(Request $request)
    {
        $incoming = DB::table('ShowGrid')
            ->orderBy('IssuedDate', 'desc')
            ->limit(10)
            ->get();

        $outgoing = DB::table('ShowGridOut')
            ->orderBy('IssuedDate', 'desc')
            ->limit(10)
            ->get();

        return Inertia::render('CDCS', [
            'incoming' => $incoming,
            'outgoing' => $outgoing,
        ]);
    }

    public function search(Request $request)
    {
        $keyword   = $request->input('keyword');
        $field     = $request->input('field');
        $type      = $request->input('type');
        $perPage   = $request->input('perPage');

        // dd($field, $keyword);

        $columnMap = [
            'Register Code'        => 'RegisterID',
            'Issued Date'          => 'IssuedDate',
            'From'                 => 'DocFrom',
            'Action To/Attention'  => 'DocTo',
            'Remark'               => 'Remark',
            'Document Category'    => 'DocCategory',
            'Subject'              => 'DocSubject',
            'Sender\'s Reference'  => 'SenderReference',
            'Response to Doc'      => 'Responde_to',
            'Drawing Number'       => 'ShowDocCode',
            'Sender Ref'           => 'CrossRef',
            'Refer To'             => 'Refer_to',
            'Responded by'         => 'Responded_by',
            'Transmittal No'       => 'TransmittalNo',
            'Inform To'            => 'InformTo',
            'Material code / name' => 'MaterialCode',
        ];

        $searchColumn = $columnMap[$field] ?? null;

        //  SEARCH INCOMING
        $query = CDCSIncoming::query();

        $query->when($type, function ($q) use ($type) {
            $q->where('RegisterID', 'LIKE', "PLS{$type}-%");
        });

        $query->when($keyword, function ($q) use ($keyword, $searchColumn) {
            if ($searchColumn) {
                $q->where($searchColumn, 'LIKE', "%{$keyword}%");
            } else {
                $q->where(function ($sub) use ($keyword) {
                    $sub->where('RegisterID', 'LIKE', "%{$keyword}%")
                        ->orWhere('DocSubject', 'LIKE', "%{$keyword}%")
                        ->orWhere('DocFrom', 'LIKE', "%{$keyword}%")
                        ->orWhere('DocTo', 'LIKE', "%{$keyword}%")
                        ->orWhere('ShowDocCode', 'LIKE', "%{$keyword}%")
                        ->orWhere('Remark', 'LIKE', "%{$keyword}%");
                });
            }
        });

        $incoming = $query
            ->orderBy('IssuedDate', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        //  SEARCH OUTGOING
        $query = CDCSOutgoing::query();

        $query->when($type, function ($q) use ($type) {
            $q->where('RegisterID', 'LIKE', "PLS{$type}-%");
        });

        $query->when($keyword, function ($q) use ($keyword, $searchColumn) {
            if ($searchColumn) {
                $q->where($searchColumn, 'LIKE', "%{$keyword}%");
            } else {
                $q->where(function ($sub) use ($keyword) {
                    $sub->where('RegisterID', 'LIKE', "%{$keyword}%")
                        ->orWhere('DocSubject', 'LIKE', "%{$keyword}%")
                        ->orWhere('DocFrom', 'LIKE', "%{$keyword}%")
                        ->orWhere('DocTo', 'LIKE', "%{$keyword}%")
                        ->orWhere('ShowDocCode', 'LIKE', "%{$keyword}%")
                        ->orWhere('Remark', 'LIKE', "%{$keyword}%");
                });
            }
        });

        $outgoing = $query
            ->orderBy('IssuedDate', 'desc')
            ->paginate($perPage)
            ->withQueryString();

        return inertia('CDCS', [
            'incoming' => $incoming,
            'outgoing' => $outgoing,
            'filters'  => $request->only([
                'keyword',
                'field',
                'type',
                'perPage',
            ]),
        ]);
    }

    public function exportIncoming(Request $request)
    {
        return Excel::download(
            new IncomingExport(
                $request->type,
                $request->keyword,
                $request->field
            ),
            'incoming.xlsx'
        );
    }

    public function exportOutgoing(Request $request)
    {
        return Excel::download(
            new OutgoingExport(
                $request->type,
                $request->keyword,
                $request->field
            ),
            'outgoing.xlsx'
        );
    }

    public function RegRefIn(Request $request, DropboxService $dropbox)
    {
        $data = $request->validate([
            'contract' => 'required',
            'register_code' => 'required',
            'register_date' => 'nullable|date',
            'attention_from' => 'nullable|string',
            'attention_to' => 'nullable|string',
            'duration_date' => 'nullable|date',
            'receive_date' => 'nullable|date',
            'from' => 'nullable|string',
            'to' => 'nullable|string',
            'action_to' => 'nullable|string',
            'inform_to' => 'nullable|string',
            'issued_date' => 'nullable|date',
            'subject' => 'nullable|string',
            'sender_ref' => 'nullable|string',
            'referred_to' => 'nullable|string',
            'response_to_doc' => 'nullable|string',
            'status' => 'nullable|string',
            'purpose' => 'nullable|string',
            'ers_response' => 'nullable|string',
            'remark' => 'nullable|string',
            'category' => 'nullable|string',
            'Responded_by' => 'nullable|string',
            'submission_no' => 'nullable|string|max:255',
            'revision' => 'nullable|string|max:255',
            'attachment' => 'nullable|array',
            'attachment.*' => 'file|mimes:pdf|max:20480',
        ]);

        $docTo = collect([
            $data['to'] ?? null,
            $data['action_to'] ?? null,
        ])
        ->filter()
        ->implode(', Act to : ');

        // Insert Register In
        DB::table('ShowGrid')->insert([
            'ShowContract' => $data['contract'],
            'RegisterID' => $data['register_code'],
            'RegDate' => $data['register_date'],
            'Submission_No' => $data['submission_no'],
            'Revision' => $data['revision'],
            'Attention_From' => $data['attention_from'],
            'Attention_To' => $data['attention_to'],
            'Duration_Date' => $data['duration_date'],
            'Receive_Date' => $data['receive_date'],
            'DocFrom' => $data['from'],
            'DocTo' => $docTo,
            'InformTo' => $data['inform_to'],
            'IssuedDate' => $data['issued_date'],
            'CrossRef' => $data['sender_ref'],
            'ReferTo' => $data['referred_to'],
            'ResponseToDocument' => $data['response_to_doc'],
            'DocSubject' => $data['subject'],
            'DocStatus' => $data['status'],
            'DocObjective' => $data['purpose'],
            'Remark' => $data['remark'],
            'DocCategory' => $data['category'],
            'ShowResponsed' => $data['Responded_by'],
            'CSC_Response' => $data['ers_response'],
        ]);

        if (!empty($data['response_to_doc'])) {
            DB::table('ShowGridOut')
                ->where('RegisterID', $data['response_to_doc'])
                ->where('DocStatus', '!=', 'Finish') // กัน update ซ้ำ
                ->update([
                    'DocStatus' => 'Finish'
                ]);
        }

        // AUTO ATTACH PDF จาก drawing_files ตาม submission_no
        $submissionNo = $data['submission_no'];
        $revision = $data['revision'];

        if ($submissionNo) {

            $drawings = DB::table('drawing_files')
                ->where('Submission_No', $submissionNo)
                ->where('SubmissionRevision', $revision)
                ->where('file_type', 'pdf')
                ->get();

            foreach ($drawings as $file) {

                // กัน duplicate
                $exists = DB::table('attachments')
                    ->where('register_id', $data['register_code'])
                    ->where('file_name', $file->file_name)
                    ->exists();

                if (!$exists) {
                    DB::table('attachments')->insert([
                        'register_id' => $data['register_code'],
                        'file_name'   => $file->file_name,
                        'file_url'    => $file->file_url,
                        'respond'     => $data['ers_response'],
                        'created_at'  => now(),
                        'updated_at'  => now(),
                    ]);
                }
            }
        }
        
        // Upload file ที่ user แนบมาเอง
        if ($request->hasFile('attachment')) {

            foreach ($request->file('attachment') as $file) {

                $result = $dropbox->upload(
                    'incoming',
                    $file->getClientOriginalName(),
                    file_get_contents($file->getRealPath())
                );

                $link = $dropbox->createSharedLink($result['path_display']);
                $url = str_replace('?dl=0', '?raw=1', $link);

                // กัน duplicate
                $exists = DB::table('attachments')
                    ->where('register_id', $data['register_code'])
                    ->where('file_name', $file->getClientOriginalName())
                    ->exists();

                if (!$exists) {
                    DB::table('attachments')->insert([
                        'register_id' => $data['register_code'],
                        'file_name'   => $file->getClientOriginalName(),
                        'file_url'    => $url,
                        'respond'     => $data['ers_response'],
                        'created_at'  => now(),
                        'updated_at'  => now(),
                    ]);
                }
            }
        }

        return redirect()->back()->with('success', 'Register In saved');
    }

    public function update(Request $request, $id)
    {
        $data = $request->validate([
            'DocStatus' => 'nullable|string',
            'CSC_Response' => 'nullable|string',
        ]);

        DB::table('ShowGrid')
            ->where('RegisterID', $id) 
            ->update([
                'DocStatus' => $data['DocStatus'],
                'CSC_Response' => $data['CSC_Response'],
            ]);

        return back()->with('success', 'Updated successfully');
    }


    public function RegRefOut(Request $request, DropboxService $dropbox)
    {
        $data = $request->validate([
            'contract'        => 'required',
            'register_code'   => 'required',
            'register_date'   => 'nullable|date',
            'from'            => 'nullable|string',
            'to'              => 'nullable|string',
            'attention_from'  => 'nullable|string',
            'attention_to'    => 'nullable|string',
            'duration_date'   => 'nullable|date',
            'action_to'       => 'nullable|string',
            'inform_to'       => 'nullable|string',
            'issued_date'     => 'nullable|date',
            'sent_date'       => 'nullable|date',
            'subject'         => 'nullable|string',
            'sender_ref'      => 'nullable|string',
            'referred_to'     => 'nullable|string',
            'response_to_doc' => 'nullable|string',
            'status'          => 'nullable|string',
            'purpose'         => 'nullable|string',
            'remark'          => 'nullable|string',
            'category'        => 'nullable|string',
            'transmittal_no'  => 'nullable|string',
            'Responded_by'    => 'nullable|string',
            'submission_no'   => 'nullable|string|max:255',
            'revision'        => 'nullable|string|max:255',
            'attachment'      => 'nullable|array',
            'attachment.*'    => 'file|mimes:pdf|max:20480',
        ]);

        $docTo = collect([
            $data['to'] ?? null,
            $data['action_to'] ?? null,
        ])
        ->filter()
        ->implode(', Act to : ');

        // Insert Register Out
        DB::table('ShowGridOut')->insert([
            'ShowContract'        => $data['contract'],
            'RegisterID'          => $data['register_code'],
            'RegDate'             => $data['register_date'],
            'Submission_No'        => $data['submission_no'],
            'Revision'             => $data['revision'],
            'From_Attention'      => $data['attention_from'],
            'To_Attention'        => $data['attention_to'],
            'Duration_Date'       => $data['duration_date'],
            'DocFrom'             => $data['from'],
            'DocTo'               => $docTo,
            'InformTo'            => $data['inform_to'],
            'IssuedDate'          => $data['issued_date'],
            'CrossRef'            => $data['sender_ref'],
            'ReferTo'             => $data['referred_to'],
            'ResponseToDocument'  => $data['response_to_doc'],
            'DocSubject'          => $data['subject'],
            'DocStatus'           => $data['status'],
            'DocObjective'        => $data['purpose'],
            'Remark'              => $data['remark'],
            'DocCategory'         => $data['category'],
            'ShowTransmittalNo'   => $data['transmittal_no'],
            'SentDate'            => $data['sent_date'],
            'ShowResponsed'       => $data['Responded_by'],
        ]);


        // AUTO ATTACH PDF จาก drawing_files ตาม submission_no
        $submissionNo = $data['submission_no'];
        $revision = $data['revision'];

        if ($submissionNo) {

            $drawings = DB::table('drawing_files')
                ->where('Submission_No', $submissionNo)
                ->where('SubmissionRevision', $request->revision)
                ->where('file_type', 'pdf')
                ->get();

            foreach ($drawings as $file) {

                // กัน duplicate
                $exists = DB::table('attachments')
                    ->where('register_id', $data['register_code'])
                    ->where('file_name', $file->file_name)
                    ->exists();

                if (!$exists) {
                    DB::table('attachments')->insert([
                        'register_id' => $data['register_code'],
                        'file_name'   => $file->file_name,
                        'file_url'    => $file->file_url,
                        'created_at'  => now(),
                        'updated_at'  => now(),
                    ]);
                }
            }
        }

        // Upload file ที่ user แนบมาเอง
        if ($request->hasFile('attachment')) {

            foreach ($request->file('attachment') as $file) {

                $result = $dropbox->upload(
                    'outgoing',
                    $file->getClientOriginalName(),
                    file_get_contents($file->getRealPath())
                );

                $link = $dropbox->createSharedLink($result['path_display']);
                $url = str_replace('?dl=0', '?raw=1', $link);

                // กัน duplicate
                $exists = DB::table('attachments')
                    ->where('register_id', $data['register_code'])
                    ->where('file_name', $file->getClientOriginalName())
                    ->exists();

                if (!$exists) {
                    DB::table('attachments')->insert([
                        'register_id' => $data['register_code'],
                        'file_name'   => $file->getClientOriginalName(),
                        'file_url'    => $url,
                        'created_at'  => now(),
                        'updated_at'  => now(),
                    ]);
                }
            }
        }

        return redirect()->back()->with('success', 'Register Out saved');
    }

    public function getDrawingsBySubmission(Request $request, $submission_no)
    {
        $revision = $request->query('revision');
        $drawings = DB::table('drawing_files')
            ->where('Submission_No', $submission_no)
            ->where('SubmissionRevision', $revision)
            ->where('file_type', 'pdf')
            ->select('file_name', 'file_url')
            ->get();

        return response()->json($drawings);
    }

    public function uploadToDropbox(Request $request, DropboxService $dropbox)
    {
        $request->validate([
            'file' => 'required|file|mimes:pdf|max:20480',
        ]);

        $file = $request->file('file');

        $original = pathinfo($file->getClientOriginalName(), PATHINFO_FILENAME);
        $ext = $file->getClientOriginalExtension();

        $safeName = preg_replace('/[^A-Za-z0-9_\-]/', '_', $original);
        $filename = time() . '_' . $safeName . '.' . $ext;

        try {
            $result = $dropbox->upload(
                'incoming',
                $filename,
                file_get_contents($file->getRealPath())
            );
        } catch (\Throwable $e) {
            return response()->json([
                'error'   => 'Upload to Dropbox failed',
                'message' => $e->getMessage(),
            ], 500);
        }

        return [
            'path' => $result['path'] ?? null,
            'url'  => $result['url'] ?? null,
        ];
    }

    public function showIncoming($id)
    {
        $data = DB::table('ShowGrid')
            ->where('RegisterID', $id)
            ->first();

        $attachments = DB::table('attachments as a')
            ->leftJoin('ShowGrid as s', 'a.register_id', '=', 's.RegisterID')
            ->where('a.register_id', $id)
            ->whereRaw("UPPER(a.file_name) NOT LIKE 'PLS%'") 
            ->select(
                'a.*',
                // 's.CSC_Response as respond'
            )
            ->get();

        $plsFiles = DB::table('attachments')
            ->where('register_id', $id)
            ->whereRaw(
                "UPPER(file_name) LIKE ?",
                [strtoupper($id) . '-%']
            )
            ->select('file_name', 'file_url')
            ->orderBy('file_name')
            ->get();

        return Inertia::render('Detail', [
            'data' => $data,
            'attachments' => $attachments,
            'plsFiles' => $plsFiles
        ]);
    }

    public function detailOut($id)
    {
        $data = DB::table('ShowGridOut')
            ->where('RegisterID', $id)
            ->first();

        $attachments = DB::table('attachments as a')
            ->leftJoin('drawing_files as d', function ($join) {
                $join->on(DB::raw('UPPER(a.file_name)'), '=', DB::raw('UPPER(d.file_name)'));
            })
            ->where('a.register_id', $id)
            ->whereRaw("UPPER(a.file_name) NOT LIKE 'PLS%'")
            ->select(
                'a.id',
                'a.file_name',
                'a.file_url',
                'a.respond', 
                'd.dwg_no',
                'd.SubmissionRevision as revision'
            )
            ->get();

        $plsFiles = DB::table('attachments')
            ->where('register_id', $id)
            ->whereRaw(
                "UPPER(file_name) LIKE ?",
                [strtoupper($id) . '-%']
            )
            ->select('file_name', 'file_url')
            ->orderBy('file_name')
            ->get();


        return Inertia::render('DetailOut', [
            'data' => $data,
            'attachments' => $attachments,
            'plsFiles' => $plsFiles
        ]);
    }

    public function updateAttachmentResponse(Request $request, $id)
    {
        $request->validate([
            'respond' => 'nullable|string'
        ]);

        DB::table('Attachments')
            ->where('file_name', $id)
            ->update([
                'respond' => $request->respond
            ]);

        return back();
    }

    public function updateOutgoing(Request $request, $id)
    {
        $data = $request->validate([
            'DocStatus' => 'nullable|string',
        ]);

        DB::table('ShowGridOut')
            ->where('RegisterID', $id)
            ->update([
                'DocStatus' => $data['DocStatus'],
            ]);

        return back()->with('success', 'Updated successfully');
    }
}
