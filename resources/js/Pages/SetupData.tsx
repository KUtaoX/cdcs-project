import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import AppLayout from '@/layouts/app-layout';
import { dashboard, users, SetupData } from '@/routes';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';
import UserPage from "./Users";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Setup Data',
        href: SetupData().url,
    },
];


const cards = [
  {
    id: 1,
    title: 'User',
    desc: 'Manage all user accounts',
    href: users().url, 
  },
  {
    id: 2,
    title: 'Organization',
    desc: 'View Organization',
    // href: '/Organization', 
  },
  {
    id: 3,
    title: 'Document',
    desc: 'View Document',
    // href: '/Document',
  },
];

export default function Setupdata() {
  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Setupdata" />
      <div className="flex h-full flex-1 flex-col gap-6 p-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950">
        
        {/* Top Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const content = (
              <div
                key={card.id}
                className="relative aspect-video rounded-2xl border border-sidebar-border/50 bg-white/70 dark:bg-neutral-900/70 dark:border-sidebar-border shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 overflow-hidden cursor-pointer"
              >
                <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
                <div className="relative z-10 p-4 flex flex-col justify-between h-full">
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                    {card.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {card.desc}
                  </p>
                </div>
              </div>
            );

            return card.href ? (
              <Link href={card.href} key={card.id}>
                {content}
              </Link>
            ) : (
              content
            );
          })}
        </div>

        {/* Main Section */}
        <div className="relative min-h-[60vh] flex-1 rounded-2xl border border-sidebar-border/50 bg-white/70 dark:bg-neutral-900/70 dark:border-sidebar-border shadow-md overflow-hidden">
          <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/10 dark:stroke-neutral-100/10" />
          <div className="relative z-10 p-6 flex flex-col items-center justify-center h-full">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
              Analytics Overview
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              This section could display charts, tables or KPIs.
            </p>
            <button className="px-5 py-2 rounded-xl bg-indigo-600 text-white font-medium shadow-md hover:bg-indigo-500 transition">
              View Reports
            </button>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
