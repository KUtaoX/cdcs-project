import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageProps as InertiaPageProps } from '@inertiajs/core'
import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';


const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Home', href: '/' },
  { title: 'CDCS', href: '/CDCS' },
];

type DrawingRow = {
  RegisterID: string;
  IssuedDate: string;
  DocFrom: string;
  DocTo: string;
  DocSubject: string;
  DocStatus: string;
  ReferTo: string;
  CrossRef: string;
  ResponseToDocument: string;
  ShowResponsed: string;
  ShowDocCode: string;
  ShowTransmittalNo: string;
  InformTo: string;
  Remark: string;
  RegDate: string;
  DocCategory: string;
};

type Pagination<T> = {
  data: T[];
  links: any[];
  meta: any;
};


interface PageProps extends InertiaPageProps {
  incoming: DrawingRow[] | Pagination<DrawingRow>;
  outgoing: DrawingRow[] | Pagination<DrawingRow>;
  filters?: {
    keyword?: string;
    field?: string;
    type?: string;
    perPage?: string;
  };
}

export default function CDCS() {
  // ดึงข้อมูลจาก Inertia props
  const { props } = usePage<PageProps>();

  const incoming = Array.isArray(props.incoming)
    ? props.incoming
    : props.incoming?.data ?? [];

  const outgoing = Array.isArray(props.outgoing)
    ? props.outgoing
    : props.outgoing?.data ?? [];

  const [keyword, setKeyword] = useState('');
  const [field, setField] = useState('RegisterID');
  const [type, setType] = useState<'1' | '2'>('1'); // S1 | S2
  const [perPage, setPerPage] = useState('50');

  useEffect(() => {
    if (props.filters) {
      setKeyword(props.filters.keyword ?? '');
      setField(props.filters.field ?? 'RegisterID');
      setType((props.filters.type as '1' | '2') ?? '1');
      setPerPage(props.filters.perPage ?? '50');
    }
  }, [props.filters]);

  const handleSearch = () => {
    router.post(
      '/CDCS/search',
      {
        keyword,
        field,
        type,
        perPage,
      },
      {
        preserveState: false,
        replace: true,
      }
    );
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Drawings Register" />
      <div className="flex flex-col h-full w-full gap-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            CDCS
          </h1>
        </div>

      {/* Search & Filter */}
      <Card>
        <CardContent className="p-4 space-y-4">

          {/* Row 1 : Filters */}
          <div className="flex flex-wrap items-center gap-4">

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Show Records
              </span>

              {/* S1 / S2 */}
              <Select value={type} onValueChange={(v) => setType(v as '1' | '2')}>
                <SelectTrigger className="w-15 border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">S1</SelectItem>
                  <SelectItem value="2">S2</SelectItem>
                </SelectContent>
              </Select>

              {/* perPage */}
              <Select value={perPage} onValueChange={setPerPage}>
                <SelectTrigger className="w-15 border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="50">50</SelectItem>
                  <SelectItem value="100">100</SelectItem>
                  <SelectItem value="200">200</SelectItem>
                </SelectContent>
              </Select>

              {/* Field */}
              <select
                value={field}
                onChange={(e) => setField(e.target.value)}
                className="w-64 rounded-md border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm"
              >
                <option value="RegisterID">Register Code</option>
                <option value="Issued Date">Issued Date</option>
                <option value="From">From</option>
                <option value="Action To/Attention">Action To / Attention</option>
                <option value="Remark">Remark</option>
                <option value="Document Category">Document Category</option>
                <option value="Subject">Subject</option>
                <option value="Sender's Reference">Sender's Reference</option>
                <option value="Refer To">Refer To</option>
                <option value="Transmittal No">Transmittal No</option>
                <option value="Inform To">Inform To</option>
              </select>
            </div>
          </div>

          {/* Row 2 : Search */}
          <div className="flex flex-wrap items-center gap-2">
            <Input
              className="flex-1 min-w-[260px]"
              placeholder="Search Register Code or keyword"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
            />

            <Button onClick={handleSearch} > SEARCH </Button>
          </div>

        </CardContent>
      </Card>


        {/* Incoming Table */}
        <Card className="flex-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Incoming{" "}
              <span className="text-xs font-normal text-gray-500">
                (Total: {incoming.length})
              </span>
            </CardTitle>
            <Button
              size="sm"
              className="text-xs px-3 py-1"
              onClick={() => {
                window.location.href = route('cdcs.export.incoming', {
                  type,
                  keyword,
                  field,
                });
              }}
            >
              TO EXCEL
            </Button>
          </CardHeader>
          <CardContent className="overflow-auto p-0">
            <table className="w-full border-collapse text-xs leading-tight min-w-[1100px]">
              <thead className="sticky top-0 bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200 z-10">
                <tr>
                  <th className="px-2 py-1 text-left w-[120px]">RegisterID</th>
                  <th className="px-2 py-1 text-left w-[100px]">IssuedDate</th>
                  <th className="px-2 py-1 text-left w-[160px]">From</th>
                  <th className="px-2 py-1 text-left w-[160px]">To</th>
                  <th className="px-2 py-1 text-left w-[200px]">Subject</th>
                  <th className="px-2 py-1 text-left w-[80px]">Status</th>
                  <th className="px-2 py-1 text-left w-[120px]">Sender Ref</th>
                  <th className="px-2 py-1 text-left w-[120px]">Refer_to</th>
                  <th className="px-2 py-1 text-left w-[120px]">Responde_to</th>
                  <th className="px-2 py-1 text-left w-[120px]">Responded_by</th>
                  {/* <th className="px-2 py-1 text-left w-[120px]">Document_code</th>
                  <th className="px-2 py-1 text-left w-[120px]">Transmittal no</th> */}
                  <th className="px-2 py-1 text-left w-[120px]">Inform to</th>
                  <th className="px-2 py-1 text-left w-[120px]">Remark</th>
                  <th className="px-2 py-1 text-left w-[120px]">Doc Register</th>
                  <th className="px-2 py-1 text-left w-[120px]">Doc Category</th>
                </tr>
              </thead>

              <tbody>
                {incoming.map((row, i) => (
                  <tr
                    key={row.RegisterID || i}
                    onClick={() => router.get(`/CDCS/incoming/${row.RegisterID}`)}
                    className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <td className="px-2 py-1 text-blue-600 hover:underline cursor-pointer whitespace-nowrap">
                      {row.RegisterID}
                    </td>
                    <td className="px-2 py-1 whitespace-nowrap">{row.IssuedDate}</td>
                    <td className="px-2 py-1 truncate max-w-[150px]">{row.DocFrom}</td>
                    <td className="px-2 py-1 truncate max-w-[150px]">{row.DocTo}</td>
                    <td className="px-2 py-1 truncate max-w-[180px]">{row.DocSubject}</td>
                    <td className="px-2 py-1 whitespace-nowrap">{row.DocStatus}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.CrossRef}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ReferTo}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ResponseToDocument}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ShowResponsed}</td>
                    {/* <td className="px-2 py-1 truncate max-w-[100px]">{row.ShowDocCode}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ShowTransmittalNo}</td> */}
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.InformTo}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.Remark}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.RegDate}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.DocCategory}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>

        {/* Outgoing Table */}
        <Card className="flex-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-semibold">
              Outgoing{" "}
              <span className="text-xs font-normal text-gray-500">
                (Total: {outgoing.length})
              </span>
            </CardTitle>
            <Button
            size="sm"
              className="text-xs px-3 py-1"
              onClick={() => {
                window.location.href = route('cdcs.export.outgoing', {
                  type,
                  keyword,
                  field,
                });
              }}>
              TO EXCEL
            </Button>
          </CardHeader>

          <CardContent className="overflow-auto p-0">
            <table className="w-full border-collapse text-xs leading-tight min-w-[1100px]">
              <thead className="sticky top-0 bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200 z-10">
                <tr>
                  <th className="px-2 py-1 text-left w-[120px]">RegisterID</th>
                  <th className="px-2 py-1 text-left w-[100px]">IssuedDate</th>
                  <th className="px-2 py-1 text-left w-[160px]">From</th>
                  <th className="px-2 py-1 text-left w-[160px]">To</th>
                  <th className="px-2 py-1 text-left w-[200px]">Subject</th>
                  <th className="px-2 py-1 text-left w-[80px]">Status</th>
                  <th className="px-2 py-1 text-left w-[120px]">Refer_to</th>
                  <th className="px-2 py-1 text-left w-[120px]">Responde_to</th>
                  <th className="px-2 py-1 text-left w-[120px]">Responded_by</th>
                  <th className="px-2 py-1 text-left w-[120px]">Document_code</th>
                  <th className="px-2 py-1 text-left w-[120px]">Transmittal no</th>
                  <th className="px-2 py-1 text-left w-[120px]">Inform to</th>
                  <th className="px-2 py-1 text-left w-[120px]">Remark</th>
                  <th className="px-2 py-1 text-left w-[120px]">Doc Register</th>
                  <th className="px-2 py-1 text-left w-[120px]">Doc Category</th>
                </tr>
              </thead>

              <tbody>
                {outgoing.map((row, i) => (
                  <tr
                    key={row.RegisterID || i}
                    onClick={() => router.get(`/CDCS/outgoing/${row.RegisterID}`)}
                    className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <td className="px-2 py-1 text-blue-600 hover:underline cursor-pointer whitespace-nowrap">
                      {row.RegisterID}
                    </td>
                    <td className="px-2 py-1 whitespace-nowrap">{row.IssuedDate}</td>
                    <td className="px-2 py-1 truncate max-w-[150px]">{row.DocFrom}</td>
                    <td className="px-2 py-1 truncate max-w-[150px]">{row.DocTo}</td>
                    <td className="px-2 py-1 truncate max-w-[180px]">{row.DocSubject}</td>
                    <td className="px-2 py-1 whitespace-nowrap">{row.DocStatus}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ReferTo}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ResponseToDocument}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ShowResponsed}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ShowDocCode}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.ShowTransmittalNo}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.InformTo}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.Remark}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.RegDate}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.DocCategory}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
