import AppLayout from '@/layouts/app-layout';
import { Head, router, useForm } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { BreadcrumbItem } from '@/types';


const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Register Drawing', href: '/RegisterDwg' },
  { title: 'Create New SubmissionNo', href: '/Drawings' },
];

export default function CreateEMWDTransmittal() {
  const { data, setData, post, processing } = useForm({
    contract: '',
    letter_no: '',
    transmittal: '',
    submission_no: '',
    revision: '',
    subject: '',
    issue_date: '',
    number_of_sheets: 0, 
    author: '',
    remark: '',
    subcontractor: '',
    category: '',
  });

  const submit = () => {
    post('/RegisterDwg/Create');
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Create WD Transmittal" />

      <div className="flex flex-col h-full w-full gap-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 p-6">
        
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">
            Create New SubmissionNo
          </h1>
        </div>

        <Card>
          <CardContent className="space-y-6 pt-6">
            <div>
              <label className="text-sm font-medium">Contract</label>
              <Select value={data.contract} onValueChange={(v) => setData('contract', v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select contract" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="S1">S1</SelectItem>
                  <SelectItem value="S2">S2</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium">Letter Number</label>
              <Input
                value={data.letter_no}
                onChange={(e) => setData('letter_no', e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Transmittal</label>
              <Input
                value={data.transmittal}
                onChange={(e) => setData('transmittal', e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Category</label>
              <Select value={data.category} onValueChange={(v) => setData('category', v)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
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

            <div>
              <label className="text-sm font-medium">SubmissionNo</label>
              <Input
                value={data.submission_no}
                onChange={(e) => setData('submission_no', e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Revision</label>
              <Input
                value={data.revision}
                onChange={(e) => setData('revision', e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Subject</label>
              <Textarea
                rows={3}
                value={data.subject}
                onChange={(e) => setData('subject', e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Issue Date</label>
              <Input
                type="date"
                value={data.issue_date}
                onChange={(e) => setData('issue_date', e.target.value)}
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={submit} disabled={processing} className="bg-blue-600">
                CREATE
              </Button>
              <Button variant="secondary" onClick={() => router.visit('/RegisterDwg')}>
                CANCEL
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
