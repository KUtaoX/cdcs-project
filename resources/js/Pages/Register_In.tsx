import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState } from 'react';
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import axios from 'axios';
import { useEffect } from 'react'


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
    from: '',
    to: '',
    action_to: ' Beni (ENGR), Supong Attathom, Sombat Chinsriwongkul ',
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
    Responded_by: '',
    revision: '',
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
  const [previewPLS, setPreviewPLS] = useState<any[]>([]);
  const totalDrawings = previewDrawings.length;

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
      <Head title="Register In" />

      <div className="p-6">
        <h1 className="text-2xl font-bold mb-6">Register In</h1>

        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-7 space-y-4">

            <div className="grid grid-cols-2 gap-4">

              {/* Contract */}
              <div>
                <label className="text-sm font-medium">Contract</label>
                <Select onValueChange={(v) => updateForm('contract', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Contract" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="S1">S1</SelectItem>
                    <SelectItem value="S2">S2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Register Code */}
              <div>
                <label className="text-sm font-medium">Register Code</label>
                <Input
                  value={form.register_code}
                  onChange={(e) => updateForm('register_code', e.target.value)}
                />
              </div>

              {/* Submission No */}
              <div>
                <label className="text-sm font-medium">Submission No</label>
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
                <label className="text-sm font-medium">Register Date</label>
                <Input
                  type="date"
                  value={form.register_date}
                  onChange={(e) => updateForm('register_date', e.target.value)}
                />
              </div>

              {/* From */}
              <div>
                <label className="text-sm font-medium">From</label>
                <Input
                  value={form.from}
                  onChange={(e) => updateForm('from', e.target.value)}
                />
              </div>

              {/* Attention To */}
              <div>
                <label className="text-sm font-medium">Attention To</label>
                <Input value={form.attention_to} onChange={(e) => updateForm('attention_to', e.target.value)} />
              </div>

              {/* To */}
              <div>
                <label className="text-sm font-medium">To</label>
                <Select onValueChange={(v) => updateForm('to', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CKST-PL JV">CKST-PL JV</SelectItem>
                    <SelectItem value="PMCSC 1">PMCSC 1</SelectItem>
                    <SelectItem value="PMCSC 2">PMCSC 2</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Action To */}
              <div>
                <label className="text-sm font-medium">Action To</label>
                <Input value={form.action_to} onChange={(e) => updateForm('action_to', e.target.value)} />
              </div>

              {/* Attention From */}
              <div className="col-span-2">
                <label className="text-sm font-medium">Attention From</label>
                <textarea
                  className="w-full border rounded-md p-2 text-sm"
                  value={form.attention_from}
                  onChange={(e) =>
                    updateForm('attention_from', e.target.value)
                  }
                />
              </div>

              {/* Inform To */}
              <div>
                <label className="text-sm font-medium">Inform To</label>
                <Input value={form.inform_to} onChange={(e) => updateForm('inform_to', e.target.value)} />
              </div>

              {/* Issued Date */}
              <div>
                <label className="text-sm font-medium">Issued Date</label>
                <Input type="date" value={form.issued_date} onChange={(e) => updateForm('issued_date', e.target.value)} />
              </div>

              {/* Sender's Ref */}
              <div>
                <label className="text-sm font-medium">Sender's Ref</label>
                <Input value={form.sender_ref} onChange={(e) => updateForm('sender_ref', e.target.value)} />
              </div>

              {/* Response to Doc */}
              <div>
                <label className="text-sm font-medium">Response to Doc</label>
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
                <label className="text-sm font-medium">Referred To</label>
                <Input value={form.referred_to} onChange={(e) => updateForm('referred_to', e.target.value)} />
              </div>

              {/* Category */}
              <div>
                <label className="text-sm font-medium">Category</label>
                <Select onValueChange={(v) => updateForm('category', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder=" " />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="00"> </SelectItem>
                    <SelectItem value="01">01 - Confidential</SelectItem>
                    <SelectItem value="02">02 - Architectural</SelectItem>
                    <SelectItem value="03">03 - Civil</SelectItem>
                    <SelectItem value="04">04 - E&amp;M</SelectItem>
                    <SelectItem value="05">05 - RFI Req</SelectItem>
                    <SelectItem value="06">06 - TQ Req</SelectItem>
                    <SelectItem value="07">07 - Material Approval Register</SelectItem>
                    <SelectItem value="08">08 - QA &amp; NCR</SelectItem>
                    <SelectItem value="09">09 - Bored Tunnel</SelectItem>
                    <SelectItem value="10">10 - Method Statement</SelectItem>
                    <SelectItem value="11">11 - Dwg</SelectItem>
                    <SelectItem value="12">12 - (P) Definitive Design Dwg</SelectItem>
                    <SelectItem value="13">13 - (D) Detailed Design Dwg</SelectItem>
                    <SelectItem value="14">14 - (C) Construction Ref. Dwg</SelectItem>
                    <SelectItem value="15">15 - (W) Working Dwg</SelectItem>
                    <SelectItem value="16">16 - (B) As Build / As Constructed Dwg</SelectItem>
                    <SelectItem value="17">17 - (M) As Manufactured Dwg</SelectItem>
                    <SelectItem value="18">18 - Instrument</SelectItem>
                    <SelectItem value="19">19 - Price / Rate</SelectItem>
                    <SelectItem value="20">20 - PLS1 &amp; PLS2</SelectItem>
                    <SelectItem value="21">21 - VO / Anticipate VO</SelectItem>

                    <SelectItem value="22">22 - Contract / Agreement</SelectItem>
                    <SelectItem value="23">23 - Appointment / Organize</SelectItem>
                    <SelectItem value="24">24 - RoW</SelectItem>
                    <SelectItem value="25">25 - Claim</SelectItem>
                    <SelectItem value="26">26 - Insurance</SelectItem>
                    <SelectItem value="27">27 - Complain</SelectItem>
                    <SelectItem value="28">28 - Survey</SelectItem>
                    <SelectItem value="29">29 - Key Date</SelectItem>
                    <SelectItem value="30">30 - Utility</SelectItem>
                    <SelectItem value="31">31 - Land / Area</SelectItem>
                    <SelectItem value="32">32 - Access</SelectItem>
                    <SelectItem value="33">33 - Reinstatement</SelectItem>
                    <SelectItem value="34">34 - Handover</SelectItem>
                    <SelectItem value="35">35 - Asset</SelectItem>
                    <SelectItem value="36">36 - Excavated Soil</SelectItem>
                    <SelectItem value="37">37 - Traffic Management</SelectItem>
                    <SelectItem value="38">38 - MWA</SelectItem>
                    <SelectItem value="39">39 - MEA</SelectItem>
                    <SelectItem value="40">40 - BMA</SelectItem>
                    <SelectItem value="41">41 - EXAT</SelectItem>
                    <SelectItem value="42">42 - MRTA</SelectItem>
                    <SelectItem value="43">43 - RTA - Royal Thai Army</SelectItem>

                    <SelectItem value="44">44 - Archaeological or Fine Arts Dept.</SelectItem>
                    <SelectItem value="45">45 - Crown Property</SelectItem>
                    <SelectItem value="46">46 - Police</SelectItem>
                    <SelectItem value="47">47 - RID - Royal Irrigation Dept.</SelectItem>

                    <SelectItem value="60">60 - Grouting + Underpinning</SelectItem>
                    <SelectItem value="70">70 - Interface</SelectItem>
                    <SelectItem value="71">71 - Request for Letter</SelectItem>
                    <SelectItem value="72">72 - Remove / Relocate</SelectItem>
                    <SelectItem value="73">73 - -</SelectItem>
                    <SelectItem value="74">74 - RTA - Nong Sarai</SelectItem>
                    <SelectItem value="75">75 - W170</SelectItem>
                    <SelectItem value="76">76 - W171</SelectItem>
                    <SelectItem value="77">77 - กทท.1(จ)12/2566 - รฟม กรมที่ดิน</SelectItem>

                    <SelectItem value="91">91 - Impact of COVID19</SelectItem>
                    <SelectItem value="92">92 - //PP19//</SelectItem>
                    <SelectItem value="99">99 - Project Reference</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              {/* Purpose */}
              <div>
                <label className="text-sm font-medium">Purpose</label>
                <Select onValueChange={(v) => updateForm('purpose', v)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Purpose" />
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
                  <SelectTrigger>
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Waiting">Waiting</SelectItem>
                    <SelectItem value="Finish">Finish</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Duration Date */}
              <div>
                <label className="text-sm font-medium">Duration Date</label>
                <Input type="date" value={form.duration_date} onChange={(e) => updateForm('duration_date', e.target.value)} />
              </div>

              {/* Receive Date */}
              <div>
                <label className="text-sm font-medium">Receive Date</label>
                <Input
                  type="date"
                  value={form.receive_date}
                  onChange={(e) =>
                    updateForm('receive_date', e.target.value)
                  }
                />
              </div>

              {/* Remark */}
              <div className="col-span-2">
                <label className="text-sm font-medium">Remark</label>
                <textarea className="w-full rounded-md border p-2 text-sm" rows={2} value={form.remark} onChange={(e) => updateForm('remark', e.target.value)} />
              </div>

              {/* ER Response */}
              <div>
                <label className="text-sm font-medium">
                  ER'S Response
                </label>
                <Select
                  onValueChange={(v) => updateForm('ers_response', v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="No Objection">
                      No Objection
                    </SelectItem>
                    <SelectItem value="No Objection With Comment">
                      No Objection With Comment
                    </SelectItem>
                    <SelectItem value="Reject">Reject</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Responded By */}
              <div className="col-span-2">
                <label className="text-sm font-medium">
                  Responded by
                </label>
                <textarea
                  rows={2}
                  className="w-full border rounded-md p-2 bg-white text-sm"
                  value={form.Responded_by} onChange={(e) => updateForm('Responded_by', e.target.value)}
                />
              </div>

            </div>

            {/* ===== BUTTONS ===== */}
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

                  router.post(route('cdcs.register.in'), data, {
                    forceFormData: true,
                    preserveScroll: true,

                    onSuccess: () => {
                      alert("Saved successfully");
                    },

                    onError: (errors) => {
                      console.log(errors);
                      alert("Validation Error");
                    }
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
                      <th className="border px-2 py-1">Response</th>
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
                          <td className="border px-2 py-1">
                            {form.ers_response || '-'}
                          </td>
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
                          {/* <td className="border px-2 py-1">No Objection With Comment</td> */}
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
