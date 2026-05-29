import AppLayout from '@/layouts/app-layout';
import { Head, usePage, Link } from '@inertiajs/react';
import { type BreadcrumbItem } from '@/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { dashboard, usersaccount, Adduser } from '@/routes';

const breadcrumbs: BreadcrumbItem[] = [
  {
    title: 'Setup Data',
    href: '/',
  },
  {
    title: 'User Group',
    href: '/users',
  },
];

export default function Users() {
  // รับข้อมูลจาก Inertia
  const page = usePage<{ users: any[] }>();
  const users = page.props.users;

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="User Group" />

      <div className="flex h-full flex-col gap-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800 dark:text-gray-100">User Group</h1>
          <div className="flex gap-2">

            <Link href={Adduser().url}>
              <Button variant="default">Add</Button>
            </Link>  

            <Link href={dashboard().url}>
              <Button variant="outline">Close</Button>
            </Link>

            <Link href={usersaccount().url}>
              <Button variant="outline">Go to User Account</Button>
            </Link>
          </div>
        </div>

        {/* Filter */}
        <Card className="shadow-md">
          <CardContent className="p-4 flex items-center gap-4">
            <label className="text-gray-700 dark:text-gray-300 font-medium">Select User Group:</label>

            <Select>
              <SelectTrigger className="w-64">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
                <SelectItem value="insider">insider</SelectItem>
                <SelectItem value="outsider">outsider</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Table */}
        <Card className="shadow-md flex-1">
          <CardHeader>
            <CardTitle>User List</CardTitle>
          </CardHeader>

          <CardContent className="p-0 overflow-auto">
            <table className="w-full border-collapse text-sm">
              {/* Table Header */}
              <thead className="bg-gray-100 dark:bg-neutral-800 text-gray-700 dark:text-gray-200">
                <tr>
                  <th className="px-4 py-2 text-left">ID</th>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Email</th>
                  <th className="px-4 py-2 text-left">Role</th>
                </tr>
              </thead>

              {/* Table Body */}
              <tbody>
                {users.length > 0 ? (
                  users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-t border-gray-200 dark:border-neutral-700 hover:bg-gray-50 dark:hover:bg-neutral-800 transition"
                    >
                      <td className="px-4 py-2 font-medium text-gray-800 dark:text-gray-100">
                        {user.id}
                      </td>
                      <td className="px-4 py-2 text-gray-600 dark:text-gray-300">
                        {user.name}
                      </td>
                      <td className="px-4 py-2 text-gray-600 dark:text-gray-300">
                        {user.email}
                      </td>
                      <td className="px-4 py-2 text-gray-600 dark:text-gray-300">
                        {user.role || "—"}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan={3}
                      className="text-center py-4 text-gray-500 dark:text-gray-400"
                    >
                      No data found.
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
