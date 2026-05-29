import AppLogoIcon from '@/components/app-logo-icon';
import { home } from '@/routes';
import { Link } from '@inertiajs/react';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
       <div className="flex min-h-svh flex-col items-center justify-center gap-6 
    bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 
    p-6 transition-colors md:p-10">
            <div className="w-full max-w-sm">
                <div className="flex flex-col gap-8">                    
                    {children}
                </div>
            </div>
        </div>
    );
}
