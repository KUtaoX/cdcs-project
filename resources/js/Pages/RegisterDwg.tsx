import AppLayout from '@/layouts/app-layout';
import { Head } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { router } from '@inertiajs/react';
import { usePage } from '@inertiajs/react';
import { Input } from "@/components/ui/input";
import { useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Home', href: '/' },
  { title: 'Drawings', href: '/drawings' },
  { title: 'Register Drawing', href: '/RegisterDwg' },
];

interface Transmittal {
  Contract: string;
  Letter_number: string;
  Transmittal: string;
  Revision: string;
  Submission_No: string;
  Subject: string;
  IssueDate: string;
}

interface PageProps {
  transmittals: Transmittal[];
  filters: {
    contract?: string;
    category?: string;   
    keyword?: string;
  };
  [key: string]: any;
}

export default function RegisterDwg() {
  // const { transmittals = [] } = usePage<PageProps>().props;
  const { transmittals = [], filters } = usePage<PageProps>().props;

  const [contract, setContract] = useState(filters?.contract || '');
  const [category, setCategory] = useState(filters?.category || '');
  const [keyword, setKeyword] = useState(filters?.keyword || '');

  const handleSearch = () => {
    router.get('/RegisterDwg', {
      contract,
      category,
      keyword,
    }, {
      preserveState: true,
      replace: true,
    });
  };
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="E&M WD Transmittal" />

      <div className="flex flex-col h-full w-full gap-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Register Drawing</h1>

        </div>

        {/* Filter */}
        <Card>
          <CardContent className="flex items-end gap-4 pt-6">
            <div className="w-48">
              <label className="text-sm font-medium">Contract</label>
              <Select value={contract} onValueChange={setContract}>
                <SelectTrigger>
                  <SelectValue placeholder="Select contract" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="S1">S1</SelectItem>
                  <SelectItem value="S2">S2</SelectItem>
                </SelectContent>
              </Select>      
            </div>

            {/* Category */}
            <div className="w-64 space-y-1">
              <label className="text-sm font-medium">Category</label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>

                <SelectContent className="max-h-80 overflow-y-auto">
                  <SelectItem value="AL">AL Alignment</SelectItem>
                  <SelectItem value="AR">AR Architecture</SelectItem>
                  <SelectItem value="BT">BT Bored Tunnel</SelectItem>
                  <SelectItem value="CC">CC Cut and Cover Tunnels</SelectItem>
                  <SelectItem value="CE">CE Civil Engineering</SelectItem>
                  <SelectItem value="CM">CM Communication</SelectItem>
                  <SelectItem value="CS">CS Combined Services Drawing</SelectItem>
                  <SelectItem value="DR">DR Drainage Services</SelectItem>
                  <SelectItem value="EC">EC Environmental Control System</SelectItem>
                  <SelectItem value="EE">EE Electrical Engineering</SelectItem>
                  <SelectItem value="EM">EM E&M</SelectItem>
                  <SelectItem value="FA">FA Fire Alarm System</SelectItem>
                  <SelectItem value="FP">FP Fire Protection</SelectItem>
                  <SelectItem value="LE">LE Lifts & Escalators</SelectItem>
                  <SelectItem value="ME">ME Mechanical Engineering</SelectItem>
                  <SelectItem value="PS">PS Power Supply</SelectItem>
                  <SelectItem value="SE">SE Structural Engineering</SelectItem>
                  <SelectItem value="SG">SG Signalling</SelectItem>
                  <SelectItem value="SN">SN Plumbing & Sanitary</SelectItem>
                  <SelectItem value="TA">TA Track Alignment</SelectItem>
                  <SelectItem value="TK">TK Trackwork</SelectItem>
                  <SelectItem value="TM">TM Traffic Management</SelectItem>
                  <SelectItem value="TV">TV Tunnel Ventilation</SelectItem>
                  <SelectItem value="UT">UT Utilities</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Keyword */}
            <div className="w-64 space-y-1">
              <label className="text-sm font-medium">Keyword</label>
              <Input
                type="text"
                placeholder="Search Contract / Category"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSearch();
                }}
              />
            </div>

            <Button onClick={handleSearch} >SEARCH</Button>

            <Button
              className="ml-auto bg-green-600 hover:bg-green-700"
              onClick={() => router.visit('/RegisterDwg/Create')}
            >
              Add New SubmissionNo
            </Button>
          </CardContent>
        </Card>

        {/* Table */}
        <Card>
          <CardHeader>
            <CardTitle>SubmissionNo List</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-900 text-white">
                  <th className="p-3 text-left">Contract</th>
                  <th className="p-3 text-left">Letter Number</th>
                  <th className="p-3 text-left">Transmittals</th>
                  <th className="p-3 text-left">SubmissionNo</th>
                  <th className="p-3 text-left">Revision</th>
                  <th className="p-3 text-left">Subject</th>
                  <th className="p-3 text-left">Issue Date</th>
                  <th className="p-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {transmittals.length > 0 ? (
                  transmittals.map((item) => (
                    <tr key={item.Submission_No} className="border-b">
                      <td className="p-3">{item.Contract}</td>
                      <td className="p-3">{item.Letter_number}</td>
                      <td className="p-3">{item.Transmittal}</td>
                      <td className="p-3">{item.Submission_No}</td>
                      <td className="p-3">{item.Revision}</td>
                      <td className="p-3">{item.Subject}</td>
                      <td className="p-3">
                        {new Date(item.IssueDate).toLocaleDateString('en-GB')}
                      </td>
                       <td className="p-3 space-x-2">

                        <Button
                          size="sm"
                          className="bg-teal-600 hover:bg-teal-700 text-white"
                          // onClick={() => router.visit(`/importData/${item.Submission_No}`)}
                          onClick={() => router.visit(`/importData/${item.Submission_No}/${item.Revision}`)}
                        >
                          REGISTER DWGS
                        </Button>
                        
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="p-3 text-center text-gray-500">
                      No Data Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}

