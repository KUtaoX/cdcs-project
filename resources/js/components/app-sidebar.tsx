import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { dashboard, drawings, CDCS, SetupData, importData, Register_In, Register_Out } from '@/routes';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import { BookOpen, Folder, LayoutGrid } from 'lucide-react';
import AppLogo from './app-logo';
import { usePage } from '@inertiajs/react';


const footerNavItems: NavItem[] = [
    // {
    //     title: 'Repository',
    //     href: 'https://github.com/laravel/react-starter-kit',
    //     icon: Folder,
    // },
    // {
    //     title: 'Documentation',
    //     href: 'https://laravel.com/docs/starter-kits#react',
    //     icon: BookOpen,
    // },
];

export function AppSidebar() {
    const { props }: any = usePage();
    const isAdmin = props.auth?.permission?.admin === "1";
    const isInsider = props.auth?.permission?.insider === "1";
    const isOutsider = props.auth?.permission?.outsider === "1";
    console.log(props.auth);

    const mainNavItems: NavItem[] = [
        // {
        //     title: 'Dashboard',
        //     href: dashboard(),
        //     icon: LayoutGrid,
        // },
        {
            title: 'CDCS',
            href: CDCS(),
            icon: Folder,
        },

        ...(isAdmin ? [
            // {
            //     title: 'CDCS',
            //     href: CDCS(),
            //     icon: Folder,
            // },
            {
                title: 'Register IN',
                href: Register_In(),
                icon: Folder,
            },    
            {
                title: 'Register OUT',
                href: Register_Out(),
                icon: Folder,
            }, 
            {
                title: 'Drawing',
                href: drawings(),
                icon: Folder,
            }, 
            {
                title: 'Setup Data',
                href: SetupData(),
                icon: LayoutGrid,
            },       
        ] : []),

        ...(isInsider ? [
        {
            title: 'Drawing',
            href: drawings(),
            icon: Folder,
        },
        {
            title: 'Register IN',
            href: Register_In(),
            icon: Folder,
        },    
        {
            title: 'Register OUT',
            href: Register_Out(),
            icon: Folder,
        }, 
        ] : []),

        ...(isOutsider ? [{
            title: 'Drawing',
            href: drawings(),
            icon: Folder
        }] : []),      
    ];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
