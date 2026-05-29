import AppLayout from '@/layouts/app-layout';
import { Head, Link, usePage } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PageProps as InertiaPageProps } from '@inertiajs/core'
import { router } from '@inertiajs/react';
import { route } from 'ziggy-js';
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Drawings', href: '/Drawings' },
];

type DrawingRow = {
  Status: string;
  Dwg_no: string;
  Title: string;
  Revision: string;
  SubmissionNo: string;
  SubmissionRevision: string;
  file_url?: string;
};

type Pagination<T> = {
  data: T[];
  links: any[];
  meta: any;
};

interface PageProps extends InertiaPageProps {
  drawings: DrawingRow[] | Pagination<DrawingRow>;
}

export default function Drawings() {

  const { drawings } = usePage<PageProps>().props;

  const [perPage, setPerPage] = useState("200");
  const [status, setStatus] = useState("W");
  const [Dwg_no, setDwg_no] = useState("Dwg_no");
  const [location, setLocation] = useState("CCTN");
  const [category, setCategory] = useState("AL");
  const [keyword, setKeyword] = useState("");

  const handleSearch = () => {
    router.post('/drawings', {
      perPage,
      status,
      Dwg_no,
      location,
      category,
      keyword,
    }, {
      preserveState: false,
      replace: true,
    });
  };

  // console.log(usePage().props);

  const drawingData = Array.isArray(drawings)
    ? drawings
    : drawings?.data ?? [];

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Drawings Register" />
      <div className="flex flex-col h-full w-full gap-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6">

        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Drawings
          </h1>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="p-4 space-y-4">

            {/* TOP ROW */}
            <div className="flex flex-wrap items-center gap-3">

              {/* Show Records */}
              <div className="flex items-center gap-2">
                <label className="text-sm font-medium whitespace-nowrap">
                  Show
                </label>
                <Select value={perPage} onValueChange={setPerPage}>
                  <SelectTrigger className="w-20">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="50">50</SelectItem>
                    <SelectItem value="100">100</SelectItem>
                    <SelectItem value="200">200</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Status */}
              <Select value={status} onValueChange={setStatus}>
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="P">P</SelectItem>
                  <SelectItem value="D">D</SelectItem>
                  <SelectItem value="C">C</SelectItem>
                  <SelectItem value="W">W</SelectItem>
                  <SelectItem value="B">B</SelectItem>
                </SelectContent>
              </Select>

              {/* Filter Type */}
              <Select value={Dwg_no} onValueChange={setDwg_no}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Dwg_no">Dwg_no</SelectItem>
                  <SelectItem value="Title">Title</SelectItem>
                  <SelectItem value="Submission">Submission</SelectItem>
                </SelectContent>
              </Select>

              {/* Location */}
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="w-28">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="CCTN">CCTN</SelectItem>
                  <SelectItem value="IV01">IV01</SelectItem>
                  <SelectItem value="PP00">PP00</SelectItem>
                  <SelectItem value="PP17">PP17</SelectItem>
                  <SelectItem value="PP18">PP18</SelectItem>
                  <SelectItem value="PP19">PP19</SelectItem>
                  <SelectItem value="PPUG">PPUG</SelectItem>
                  <SelectItem value="PROJ">PROJ</SelectItem>
                  <SelectItem value="TUNL">TUNL</SelectItem>
                  <SelectItem value="VIAD">VIAD</SelectItem>
                  <SelectItem value="VS01">VS01</SelectItem>
                </SelectContent>
              </Select>

              {/* Category */}
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="w-56">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent className="max-h-80 overflow-y-auto">
                  <SelectItem value="AL">AL Alignment</SelectItem>
                  <SelectItem value="AR">AR Architecture</SelectItem>
                  <SelectItem value="BT">BT Bored Tunnel (including intervention shafts)</SelectItem>
                  <SelectItem value="CC">CC Cut and Cover Tunnels</SelectItem>
                  <SelectItem value="CE">CE Civil Engineering (earth work, survey, truck drainage, etc.)</SelectItem>
                  <SelectItem value="CM">CM Communication</SelectItem>
                  <SelectItem value="CS">CS Combined Services Drawing</SelectItem>
                  <SelectItem value="DR">DR Drainage Services</SelectItem>
                  <SelectItem value="EC">EC Environmental Control System</SelectItem>
                  <SelectItem value="EE">EE Electrical Engineering (low voltage)</SelectItem>
                  <SelectItem value="EM">EM E&amp;M</SelectItem>
                  <SelectItem value="EQ">EQ Maintenance Equipment</SelectItem>
                  <SelectItem value="FA">FA Fire Alarm System</SelectItem>
                  <SelectItem value="FC">FC Automatic Fare Collection</SelectItem>
                  <SelectItem value="FP">FP Fire Protection</SelectItem>
                  <SelectItem value="GE">GE Geotechnical Engineering</SelectItem>
                  <SelectItem value="GN">GN General Drawing Depot</SelectItem>
                  <SelectItem value="GS">GS Graphic &amp; Signage</SelectItem>
                  <SelectItem value="GW">GW General Works</SelectItem>
                  <SelectItem value="LE">LE Lifts &amp; Escalators</SelectItem>
                  <SelectItem value="LS">LS Landscape</SelectItem>
                  <SelectItem value="ME">ME Mechanical Engineering</SelectItem>
                  <SelectItem value="PS">PS Power Supply</SelectItem>
                  <SelectItem value="RS">RS Rolling Stock</SelectItem>
                  <SelectItem value="RW">RW Right-Of-Way</SelectItem>
                  <SelectItem value="SB">SB Substructures</SelectItem>
                  <SelectItem value="SE">SE Structural Engineering</SelectItem>
                  <SelectItem value="SG">SG Signalling</SelectItem>
                  <SelectItem value="SN">SN Plumbing &amp Sanitary System</SelectItem>
                  <SelectItem value="SO">SO Structural Opening Drawing</SelectItem>
                  <SelectItem value="SP">SP Superstructures</SelectItem>
                  <SelectItem value="SY">SY System</SelectItem>
                  <SelectItem value="TA">TA Track Alignment</SelectItem>
                  <SelectItem value="TK">TK Trackwork</SelectItem>
                  <SelectItem value="TM">TM Traffic Management</SelectItem>
                  <SelectItem value="TV">TV Tunnel Ventilation System</SelectItem>
                  <SelectItem value="TW">TW Temporary Works</SelectItem>
                  <SelectItem value="UT">UT Utilities</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* BOTTOM ROW */}
            <div className="flex flex-wrap items-center gap-3">

              {/* Search Input */}
              <Input
                className="flex-1 min-w-[250px]"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                placeholder="Keyword (comma for multiple)"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
              />

              {/* Buttons */}
              <Button onClick={handleSearch}> SEARCH </Button>

              <Button
                className="ml-auto bg-green-600 hover:bg-green-700"
                onClick={() => router.visit('/RegisterDwg')}
              >
                Register Drawings
              </Button>
            </div>

          </CardContent>
        </Card>

        {/* Table */}
        <Card className="flex-1">
          <CardHeader className="flex flex-row items-center justify-between">
            <Button
              size="sm"
              className="text-xs px-3 py-1"
              onClick={() => {
                window.location.href = route('drawings.export', {
                  status,
                  keyword,
                  field: Dwg_no,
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
                  <th className="px-2 py-1 text-left w-[60px]">Status</th>
                  <th className="px-2 py-1 text-left w-[100px]">Dwg_no</th>
                  <th className="px-2 py-1 text-left w-[60px]">Revision</th>
                  <th className="px-2 py-1 text-left w-[250px]">Title</th>
                  <th className="px-2 py-1 text-left w-[60px]">SubmissionNo</th>
                  <th className="px-2 py-1 text-left w-[60px]">SubmissionRevision</th>
                </tr>
              </thead>

              <tbody>
                {drawingData.map((row, i) => (
                  <tr
                    key={row.Dwg_no || i}
                    className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800"
                  >
                    <td className="px-2 py-1 whitespace-nowrap">{row.Status}</td>
                    <td className="px-2 py-1 whitespace-nowrap">
                      {row.file_url ? (
                        <a
                          href={row.file_url}
                          target="_blank"
                          className="text-blue-600 hover:underline"
                        >
                          {row.Dwg_no}
                        </a>
                      ) : (
                        row.Dwg_no
                      )}
                    </td>
                    <td className="px-2 py-1 whitespace-nowrap">{row.Revision}</td>
                    <td className="px-2 py-1 truncate max-w-[180px]">{row.Title}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.SubmissionNo}</td>
                    <td className="px-2 py-1 truncate max-w-[100px]">{row.SubmissionRevision}</td>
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
