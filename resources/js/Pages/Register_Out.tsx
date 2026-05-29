import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import axios from 'axios';
import { useEffect } from 'react';


function parseDrawingName(filename: string) {
  const name = filename.replace('.pdf', '');
  const parts = name.split('-');

  const status = parts[0];
  const revision = parts[parts.length - 1];
  const dwg_no = parts.slice(1, parts.length - 1).join('-');

  return { status, dwg_no, revision };
}

function isPLSFile(filename: string) {
  const name = filename.replace('.pdf', '').toUpperCase();
  return /^PLS\d-/.test(name); 
}

export default function RegisterIn() {

    const [form, setForm] = useState({
    contract: '',
    register_code: '',
    register_date: '',
    submission_no: '',
    revision: '',
    from: '',
    to: '',
    action_to: '',
    attention_from: '',
    attention_to: '',
    inform_to: '',
    issued_date: '',
    sender_ref: '',
    response_to_doc: '',
    subject: '',
    referred_to: '',
    purpose: '',
    status: '',
    duration_date: '',
    receive_date: '',
    remark: '',
    ers_response: '',
    category: '',
    transmittal_no: '',
    sent_date: '',
    Responded_by: '',
    attachment: [] as File[],
  });

  const updateForm = (key: string, value: any) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const removeFile = (index: number) => {
    setForm(prev => ({
      ...prev,
      attachment: prev.attachment.filter((_, i) => i !== index)
    }));
  };

  const [previewDrawings, setPreviewDrawings] = useState<any[]>([]);
  const totalDrawings = previewDrawings.length;

  const [previewPLS, setPreviewPLS] = useState<any[]>([]);

    useEffect(() => {

      if (!form.submission_no || !form.revision) {
        setPreviewDrawings([]);
        return;
      }

      const timeout = setTimeout(() => {
        axios.get(`/api/drawings/${form.submission_no}?revision=${form.revision}`)
          .then(res => {
            setPreviewDrawings(res.data);
          })
          .catch(() => {
            setPreviewDrawings([]);
          });
      }, 500); // delay กันยิงถี่

      return () => clearTimeout(timeout);

    }, [form.submission_no, form.revision]);

  const drawingFiles = form.attachment.filter(
      file => !isPLSFile(file.name)
  );

  const plsFiles = form.attachment.filter(
      file => isPLSFile(file.name)
  );

  return (
    <AppLayout>
      <Head title="Register Out" />

      <div className="p-6 min-h-screen">
        <h1 className="text-xl font-semibold mb-4">Register Out</h1>

        {/* ===== MAIN GRID ===== */}
        <div className="grid grid-cols-12 gap-6">

          {/* ================= LEFT PANEL ================= */}
          <div className="col-span-6 space-y-3">

            <div className="grid grid-cols-2 gap-3">

              {/* Contract */}
              <div>
                <label className="text-sm font-medium">Contract</label>
                <Select onValueChange={(v) => updateForm('contract', v)}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="S1">S1</SelectItem>
                    <SelectItem value="S2">S2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Register Code */}
              <div>
                <label className="text-sm font-medium">
                  Register Code
                </label>
                <Input
                  className="bg-white"
                  value={form.register_code}
                  onChange={(e) =>
                    updateForm('register_code', e.target.value)
                  }
                />
              </div>

              {/* Submission No */}
              <div>
                <label className="text-sm font-medium">SubmissionNo</label>
                <Input
                  value={form.submission_no}
                  onChange={(e) => updateForm('submission_no', e.target.value)}
                />
              </div>

              {/* Revision */}
              <div>
                <label className="text-sm font-medium">Revision</label>
                <Input
                  value={form.revision}
                  onChange={(e) => updateForm('revision', e.target.value)}
                />
              </div>

              {/* Register Date */}
              <div>
                <label className="text-sm font-medium">
                  Register Date
                </label>
                <Input
                  type="date"
                  className="bg-white"
                  value={form.register_date}
                  onChange={(e) =>
                    updateForm('register_date', e.target.value)
                  }
                />
              </div>

              {/* From */}
              <div>
                <label className="text-sm font-medium">From</label>
                <Input
                  className="bg-white"
                  value={form.from}
                  onChange={(e) =>
                    updateForm('from', e.target.value)
                  }
                />
              </div>

              {/* From Attention */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  From Attention
                </label>
                <Input className="bg-white" value={form.attention_from} onChange={(e) => updateForm('attention_from', e.target.value)} />
              </div>

              {/* To */}
              <div>
                <label className="text-sm font-medium">To</label>
                <Input value={form.to} onChange={(e) => updateForm('to', e.target.value)} />
              </div>

              {/* To Attention */}
              <div className="col-span-2">
                <label className="text-sm font-medium">To Attention</label>
                <Input className="bg-white" value={form.attention_to} onChange={(e) => updateForm('attention_to', e.target.value)} />
              </div>

              {/* Inform To */}
              <div className="col-span-2">
                <label className="text-sm font-medium">Inform To</label>
                <Input value={form.inform_to} onChange={(e) => updateForm('inform_to', e.target.value)} />
              </div>

              {/* Issued Date */}
              <div>
                <label className="text-sm font-medium">Issued Date</label>
                <Input type="date" value={form.issued_date} onChange={(e) => updateForm('issued_date', e.target.value)} />
              </div>

              {/* Response To Doc */}
              <div>
                <label className="text-sm font-medium">
                  Response to Doc
                </label>
                <Input value={form.response_to_doc} onChange={(e) => updateForm('response_to_doc', e.target.value)} />
              </div>

              {/* Subject */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Subject / Keyword
                </label>
                <textarea
                  className="w-full border rounded-md p-2 text-sm"
                  rows={3}
                  value={form.subject}
                  onChange={(e) => updateForm('subject', e.target.value)}
                />
              </div>

              {/* Referred To */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Referred To
                </label>
                <Input value={form.referred_to} onChange={(e) => updateForm('referred_to', e.target.value)} />
              </div>

              {/* Category */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Category
                </label>
                <Select onValueChange={(v) => updateForm('category', v)}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="01">
                      01 - Confidential
                    </SelectItem>
                    <SelectItem value="11">
                      11 - Dwg
                    </SelectItem>
                    <SelectItem value="21">
                      21 - VO
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Submission For + Status */}
              <div>
                <label className="text-sm font-medium">
                  Submission For
                </label>
                <Select onValueChange={(v) => updateForm('purpose', v)}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="For Response" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="For Response">
                      For Response
                    </SelectItem>
                    <SelectItem value="For Approval">
                      For Approval
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* Status */}
              <div>
                <label className="text-sm font-medium">Status</label>
                <Select onValueChange={(v) => updateForm('status', v)}>
                  <SelectTrigger className="bg-white">
                    <SelectValue placeholder="Waiting" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Waiting">
                      Waiting
                    </SelectItem>
                    <SelectItem value="Finish">
                      Finish
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Duration Date */}
              <div>
                <label className="text-sm font-medium">
                  Duration Date
                </label>
                <Input type="date" value={form.duration_date} onChange={(e) => updateForm('duration_date', e.target.value)} />
              </div>

              {/* Sent Date */}
              <div>
                <label className="text-sm font-medium">
                  Sent Date
                </label>
                <Input type="date" value={form.sent_date} onChange={(e) => updateForm('sent_date', e.target.value)} />
              </div>

              {/* Transmittal */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Transmittal No
                </label>
                <Input value={form.transmittal_no} onChange={(e) => updateForm('transmittal_no', e.target.value)} />
              </div>

              {/* Remark */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Remark
                </label>
                <textarea
                  rows={2}
                  value={form.remark}
                  onChange={(e)=>updateForm('remark', e.target.value)}
                  className="w-full border rounded-md p-2 bg-white text-sm"
                />
              </div>

              {/* Responded By */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Responded by
                </label>
                <textarea
                  rows={2}
                  className="w-full border rounded-md p-2 bg-white text-sm"
                  value={form.Responded_by} onChange={(e)=>updateForm('Responded_by', e.target.value)}
                />
              </div>

            </div>

            {/* Buttons */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => router.visit(route('CDCS'))}
              >
                Close
              </Button>

              <Button
                className="bg-green-600 hover:bg-green-700"
                onClick={() => {
                  const data = new FormData();
                  Object.entries(form).forEach(([key, value]) => {
                    if (key !== "attachment" && value !== null) {
                      data.append(key, value as any);
                    }
                  });
                  form.attachment.forEach((file) => {
                    data.append("attachment[]", file);
                  });
                  router.post(route('cdcs.register.out'), data, {
                    forceFormData: true
                  });
                }}
              >
                Save
              </Button>
            </div>

          </div>

          {/* ================= RIGHT SIDE (ATTACH + TABLE) ================= */}
          <div className="col-span-5 space-y-4">

            {/* Attach */}
            <div className="border rounded-lg p-4 space-y-3">
              <h2 className="font-semibold">Attach File</h2>

              <Input
                type="file"
                accept="application/pdf"
                multiple
                onChange={(e) => {
                  const files = Array.from(e.target.files || []);
                  setForm(prev => ({
                    ...prev,
                    attachment: [...prev.attachment, ...files]
                  }));
                }}
              />
            </div>

            {/* PLS Table */}
            <div className="border rounded-lg p-4 mt-4">
              <h2 className="font-semibold mb-3">PLS Files</h2>

              <div className="overflow-auto max-h-[300px]">
                <table className="w-full text-sm border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border px-2 py-1">File Name</th>
                      <th className="border px-2 py-1">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {previewPLS.map((file, index) => (
                      <tr key={`pls-preview-${index}`} className="bg-blue-50">
                        <td className="border px-2 py-1">{file.file_name}</td>
                        <td className="border px-2 py-1 text-center">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() =>
                              setPreviewPLS(prev => prev.filter((_, i) => i !== index))
                            }
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}

                    {/* PLS จาก upload */}
                    {plsFiles.map((file, index) => (
                      <tr key={`pls-upload-${index}`}>
                        <td className="border px-2 py-1">{file.name}</td>
                        <td className="border px-2 py-1 text-center">
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => {
                              const realIndex = form.attachment.findIndex(f => f === file);
                              removeFile(realIndex);
                            }}
                          >
                            Remove
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Drawing Table */}
            <div className="border rounded-lg p-4">
              <h2 className="font-semibold mb-3">Drawings (Total: {totalDrawings})</h2>

              <div className="overflow-auto max-h-[400px]">
                <table className="w-full text-sm border">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="border px-2 py-1">Status</th>
                      <th className="border px-2 py-1">Dwg No</th>
                      <th className="border px-2 py-1">Rev</th>
                      <th className="border px-2 py-1">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {/* Preview จาก submission_no */}
                    {previewDrawings.map((file, index) => {

                      const { status, dwg_no, revision } = parseDrawingName(file.file_name);

                      return (
                        <tr key={`preview-${index}`} className="bg-blue-50">
                          <td className="border px-2 py-1">{status}</td>
                          <td className="border px-2 py-1">{dwg_no}</td>
                          <td className="border px-2 py-1">{revision}</td>
                          <td className="border px-2 py-1 text-center">
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => {
                                setPreviewDrawings(prev =>
                                  prev.filter((_, i) => i !== index)
                                );
                              }}
                            >
                              Remove
                            </Button>
                          </td>
                        </tr>
                      );
                    })}

                    {/* File ที่ user upload */}
                    {drawingFiles.map((file, index) => {

                      const { status, dwg_no, revision } = parseDrawingName(file.name);

                      return (
                        <tr key={`upload-${index}`} className="hover:bg-gray-50">
                          <td className="border px-2 py-1">{status}</td>
                          <td className="border px-2 py-1">{dwg_no}</td>
                          <td className="border px-2 py-1">{revision}</td>
                          <td className="border px-2 py-1"></td>
                          <td className="border px-2 py-1 text-center">
                            <Button
                              variant="destructive"
                              size="sm"
                              onClick={() => removeFile(index)}
                            >
                              Remove
                            </Button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        </div>
      </div>
    </AppLayout>
  );
}
