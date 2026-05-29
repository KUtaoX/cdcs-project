import AppLayout from '@/layouts/app-layout';
import { usePage } from '@inertiajs/react';
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';

export default function DetailOut() {

  const { data, attachments, plsFiles } = usePage().props as any;

  return (
    <AppLayout>

      <div className="p-6 space-y-6">

        <h1 className="text-xl font-bold">
          Outgoing Detail
        </h1>

        {/* MAIN INFO */}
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
          <div><b>From :</b> {data.DocFrom}</div>
          <div><b>To :</b> {data.DocTo}</div>
          <div><b>From Attention :</b> {data.From_Attention}</div>
          <div><b>To Attention :</b> {data.To_Attention}</div>
          <div><b>Issued Date :</b> {data.IssuedDate}</div>
          <div><b>Submission No. :</b> {data.Submission_No}</div>
          <div><b>Sub.Rev :</b> {data.Revision}</div>
          <div>
            <b>Status :</b>{" "}
            <select
              value={data.DocStatus || ''}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                router.post(route('outgoing.update', data.RegisterID), {
                  DocStatus: e.target.value,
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
          <div><b>Inform To :</b> {data.InformTo}</div>
          <div><b>Subject :</b> {data.DocSubject}</div>
          <div><b>Refer To :</b> {data.ReferTo}</div>
          <div><b>Respond To :</b> {data.ResponseToDocument}</div>
          <div><b>Transmittal No :</b> {data.ShowTransmittalNo}</div>
          <div><b>Inform To :</b> {data.InformTo}</div>
          <div><b>Remark :</b> {data.Remark}</div>
          <div><b>Submission For :</b> {data.DocObjective}</div>
          <div><b>Duration Date :</b> {data.Duration_Date}</div>
          <div><b>Sent Date :</b> {data.SentDate}</div>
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
                  <th className="border px-3 py-2 text-left w-16">No</th>
                  <th className="border px-3 py-2 text-left">File Name</th>
                  {/* <th className="border px-3 py-2">Respond</th> */}
                  <th className="border px-3 py-2 text-center w-32">Action</th>
                </tr>
              </thead>

              <tbody>

                {attachments.map((file:any, index:number) => (

                  <tr key={file.id} className="hover:bg-gray-50">

                    <td className="border px-3 py-2">
                      {index + 1}
                    </td>

                    <td className="border px-3 py-2">
                      {file.file_name}
                    </td>

                    {/* <td className="border px-3 py-2">
                      <select
                        value={file.respond || ''}
                        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                          router.post(route('attachment.update', file.file_name), {
                            respond: e.target.value,
                            register_id: data.RegisterID,
                          }, {
                            preserveScroll: true,
                            onSuccess: () => {
                              router.reload({ only: ['attachments'] });
                            }
                          });
                        }}
                        className="border px-2 py-1"
                      >
                        <option value="">-- Select --</option>
                        <option value="No Objection">No Objection</option>
                        <option value="No Objection With Comment">No Objection With Comment</option>
                        <option value="Reject">Reject</option>
                      </select>
                    </td> */}

                    <td className="border px-3 py-2 text-center">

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