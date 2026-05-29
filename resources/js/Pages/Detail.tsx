import AppLayout from '@/layouts/app-layout';
import { usePage, useForm } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { router } from '@inertiajs/react';

export default function Detail() {

  const { data, attachments, plsFiles, flash } = usePage().props as any;

  const { data: form, setData, post, processing } = useForm<{
    DocStatus: string;
    CSC_Response: string;
  }>({
    DocStatus: data.DocStatus || '',
    CSC_Response: data.CSC_Response || '',
  });

  const handleSubmit = () => {
    post(route('incoming.update',  data.RegisterID));
  };

  return (
    <AppLayout>

      <div className="p-6 space-y-6">

        <h1 className="text-xl font-bold">
          Incoming Detail
        </h1>

        {/* success message */}
        {flash?.success && (
          <div className="text-green-600 font-semibold">
            {flash.success}
          </div>
        )}

        <div className="grid grid-cols-2 gap-4 border p-4 rounded">

          <div>
            <b>Register ID :</b>{" "}
            {plsFiles.length > 0 ? (
              <a
                href={plsFiles[0].file_url}
                target="_blank"
                className="text-blue-600 underline"
              >
                {data.RegisterID}
              </a>
            ) : (
              data.RegisterID
            )}
          </div>

          <div><b>Register Date :</b> {data.RegDate}</div>
          <div><b>Issued Date :</b> {data.IssuedDate}</div>
          <div><b>From :</b> {data.DocFrom}</div>
          <div><b>To :</b> {data.DocTo}</div>
          <div><b>Attention From :</b> {data.Attention_from}</div>
          <div><b>Attention To :</b> {data.Attention_to}</div>
          <div><b>Subject :</b> {data.DocSubject}</div>
          <div><b>Sender Ref :</b> {data.CrossRef}</div>
          <div><b>Refer To :</b> {data.ReferTo}</div>
          <div><b>Inform To :</b> {data.InformTo}</div>
          <div><b>Remark :</b> {data.Remark}</div>
          <div><b>Duration Date :</b> {data.Duration_Date}</div>
          <div><b>Receive Date :</b> {data.Receive_Date}</div>

          {/* Status */}
          <div>
            <b>Status :</b>{" "}
            <select
              value={form.DocStatus}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                const value = e.target.value;

                setData('DocStatus', value);

                router.post(route('incoming.update', data.RegisterID), {
                  DocStatus: value,
                  CSC_Response: form.CSC_Response,
                }, {
                  preserveScroll: true,
                  onSuccess: () => {
                    router.reload({ only: ['data'] });
                  }
                });
              }}
              className="border px-2 py-1 ml-2"
            >
              <option value="Waiting">Waiting</option>
              <option value="Finish">Finish</option>
            </select>
          </div>

          {/* ER Response */}
          <div>
            <b>ER's Response :</b>{" "}
            <select
              value={form.CSC_Response}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                const value = e.target.value;

                setData('CSC_Response', value);

                router.post(route('incoming.update', data.RegisterID), {
                  DocStatus: form.DocStatus,
                  CSC_Response: value,
                }, {
                  preserveScroll: true,
                  onSuccess: () => {
                    router.reload({ only: ['data'] });
                  }
                });
              }}
              className="border px-2 py-1 ml-2"
            >
              <option value="No Objection">No Objection</option>
              <option value="No Objection With Comment">No Objection With Comment</option>
              <option value="Reject">Reject</option>
            </select>
          </div>
          <div><b>Purpose :</b> {data.DocObjective}</div>
          <div><b>Responde To :</b> {data.ResponseToDocument}</div>
          <div><b>Responded By :</b> {data.ShowResponsed}</div>

        </div>

        {/* attachments */}
        <div className="mt-6 border p-4 rounded">

          <h2 className="font-semibold mb-2">
            Drawing (Total :{attachments.length} files)
          </h2>

          {attachments.length === 0 && (
            <p className="text-gray-500">No files</p>
          )}

          {attachments.length > 0 && (

            <table className="w-full border border-gray-300">

              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-3 py-2">No</th>
                  <th className="border px-3 py-2">File Name</th>
                  <th className="border px-3 py-2">Respond</th>
                  <th className="border px-3 py-2">Action</th>
                </tr>
              </thead>

              <tbody>
                {attachments.map((file: any, index: number) => (

                  <tr key={file.id}>

                    <td className="border px-3 py-2">{index + 1}</td>

                    <td className="border px-3 py-2">
                      {file.file_name}
                    </td>

                    <td className="border px-3 py-2">
                      <select
                        value={file.respond || ''}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                          router.post(route('attachment.update', file.file_name), {
                            respond: e.target.value,
                          }, {
                            preserveScroll: true,
                          });
                        }}  
                        className="border px-2 py-1"
                      >
                        <option value="">-- Select --</option>
                        <option value="No Objection">No Objection</option>
                        <option value="No Objection With Comment">No Objection With Comment</option>
                        <option value="Reject">Reject</option>
                      </select>
                    </td>

                    <td className="border px-3 py-2">
                      <a
                        href={file.file_url}
                        target="_blank"
                        className="text-blue-600 underline"
                      >
                        View
                      </a>
                    </td>

                  </tr>

                ))}
              </tbody>

            </table>

          )}

        </div>

      </div>

    </AppLayout>
  );
}