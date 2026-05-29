import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { router } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import Swal from 'sweetalert2'
import { useEffect } from 'react'

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Register Drawing', href: '/RegisterDwg' },
  { title: 'Import Drawing list from excel file', href: '/Drawings' },
];

interface ImportProps {
  importedData?: any[];
  submission_no: string;
  revision: string;
}

export default function ImportData({ importedData, submission_no, revision }: ImportProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [cadFiles, setCadFiles] = useState<File[]>([]);
  const [pdfFiles, setPdfFiles] = useState<File[]>([]);  
  const [uploadingCad, setUploadingCad] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);

  const { flash } = usePage().props as any;
  useEffect(() => {
    if (flash?.error) {
      Swal.fire({
        icon: 'error',
        title: 'Upload Error',
        html: flash.error.split('|').join('<br>'),
      });
    }
    if (flash?.success) {
      Swal.fire({
        icon: 'success',
        title: 'Success',
        text: flash.success,
      });
    }
  }, [flash]);

  const submitImport = () => {
    if (!file) return alert('กรุณาเลือกไฟล์ Excel');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('submission_no', submission_no);
    formData.append('revision', revision);

    setLoading(true);

    router.post('/drawings/import', formData, {
      forceFormData: true,
      onFinish: () => setLoading(false),
    });
  };

  const submitUploadCad = () => {
    if (!cadFiles.length) return alert('กรุณาเลือกไฟล์ CAD');

    const formData = new FormData();

    cadFiles.forEach((file) => {
      formData.append('files[]', file);
    });

    formData.append('type', 'cad');
    formData.append('submission_no', submission_no);
    formData.append('revision', revision);
  
    setUploadingCad(true);

    router.post('/drawings/upload-dropbox', formData, {
      forceFormData: true,
      onFinish: () => setUploadingCad(false),
    });
  };

  const submitUploadPdf = () => {
    if (!pdfFiles.length) return alert('กรุณาเลือกไฟล์ PDF');

    const formData = new FormData();

    pdfFiles.forEach((file) => {
      formData.append('files[]', file);
    });

    formData.append('type', 'pdf');
    formData.append('submission_no', submission_no);
    formData.append('revision', revision);

    setUploadingPdf(true);

    router.post('/drawings/upload-dropbox', formData, {
      forceFormData: true,
      onFinish: () => setUploadingPdf(false),
    });
  };
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Drawings Register" />

      <div className="flex flex-col h-full w-full gap-6 p-6">

        {flash?.error && (
          <div className="bg-red-100 text-red-700 p-3 rounded">
            <ul className="list-disc ml-5">
              {flash.error.split('|').map((e: string, i: number) => (
                <li key={i}>{e}</li>
              ))}
            </ul>
          </div>
        )}

        {flash?.success && (
          <div className="bg-green-100 text-green-700 p-3 rounded">
            {flash.success}
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Import Drawing - Submission No: {submission_no} Rev : {revision}</CardTitle>
          </CardHeader>

          <CardContent className="flex gap-3 items-center">
            <Input
              type="file"
              accept=".xlsx,.xls"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />

            <Button onClick={submitImport} disabled={loading}>
              {loading ? 'Importing...' : 'IMPORT'}
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Upload CAD (DWG / CAD)</CardTitle>
          </CardHeader>

          <CardContent className="flex gap-3 items-center">
            <Input
              type="file"
              multiple
              accept=".dwg,.dxf"
              onChange={(e) => setCadFiles(Array.from(e.target.files || []))}
            />

            <Button onClick={submitUploadCad} disabled={uploadingCad}>
              {uploadingCad ? 'Uploading...' : 'UPLOAD CAD'}
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Upload PDF</CardTitle>
          </CardHeader>

          <CardContent className="flex gap-3 items-center">
            <Input
              type="file"
              multiple  
              accept=".pdf"
              onChange={(e) => setPdfFiles(Array.from(e.target.files || []))}
            />

            <Button onClick={submitUploadPdf} disabled={uploadingPdf}>
              {uploadingPdf ? 'Uploading...' : 'UPLOAD PDF'}
            </Button>
          </CardContent>
        </Card>
        {importedData && importedData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Imported Result ({importedData.length} files) </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-auto">
                <table className="min-w-full border text-sm">
                  <thead>
                    <tr>
                      <th className="border px-2 py-1">Status</th>
                      <th className="border px-2 py-1">Dwg No.</th>
                      <th className="border px-2 py-1">Revision</th>
                      <th className="border px-2 py-1">Title</th>
                      <th className="border px-2 py-1">Submission No.</th>
                      <th className="border px-2 py-1">Submission Rev</th>
                    </tr>
                  </thead>
                  <tbody>
                    {importedData.map((item, index) => (
                      <tr key={index}>
                        <td className="border px-2 py-1">{item.Status}</td>
                        <td className="border px-2 py-1">
                          {item.file_url ? (
                            <button
                              className="text-blue-600 underline"
                              onClick={() => window.open(item.file_url, "_blank")}
                            >
                              {item.Dwg_no}
                            </button>
                          ) : (
                            item.Dwg_no
                          )}
                        </td>
                        <td className="border px-2 py-1">{item.Revision}</td>
                        <td className="border px-2 py-1">{item.Title}</td>
                        <td className="border px-2 py-1">{item.SubmissionNo}</td>
                        <td className="border px-2 py-1">{item.SubmissionRevision}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}
