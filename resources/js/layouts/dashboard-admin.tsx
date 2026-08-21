import React from 'react';
import { Head } from '@inertiajs/react';
import Sidebar from '@/components/ecommerce/sidebar';
import GlobalToast from '@/components/global-toast';

interface EcommerceLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function EcommerceLayout({
    children,
    title,
}: EcommerceLayoutProps) {
    return (
        <div className="min-h-screen bg-gray-950 font-sans text-gray-300 selection:bg-orange-500/30 selection:text-orange-200">
            <GlobalToast />

            {title && <Head title={title} />}

            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="min-h-screen pl-[124px] pr-5">
                <main className="min-h-screen w-full pt-5">
                    {children}
                </main>
            </div>
        </div>
    );
}