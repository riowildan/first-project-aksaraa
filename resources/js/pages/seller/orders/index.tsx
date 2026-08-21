import * as React from 'react';
import DashboardAdmin from '@/layouts/dashboard-admin';
import { Head, Link } from '@inertiajs/react';
import { DataTable } from '@/components/ecommerce/data-tabel-orders/data-table';
import { getOrderColumns, Order } from '@/components/ecommerce/data-tabel-orders/columns';
import { Clock, Package, CheckCircle, XCircle, ArrowLeft, Mountain } from 'lucide-react';

export default function Index({ orders = [] }: { orders: Order[] }) {
    const getStatusIcon = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'diproses': return <Clock className="w-3.5 h-3.5 mr-1.5" />;
            case 'dikirim': return <Package className="w-3.5 h-3.5 mr-1.5" />;
            case 'selesai': return <CheckCircle className="w-3.5 h-3.5 mr-1.5" />;
            case 'dibatalkan': return <XCircle className="w-3.5 h-3.5 mr-1.5" />;
            default: return <Clock className="w-3.5 h-3.5 mr-1.5" />;
        }
    };

    const getStatusStyle = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'diproses': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
            case 'dikirim': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
            case 'selesai': return 'bg-green-500/20 text-green-400 border-green-500/30';
            case 'dibatalkan': return 'bg-red-500/20 text-red-400 border-red-500/30';
            default: return 'bg-gray-800 text-gray-400 border-gray-700';
        }
    };

    // Memoize kolom agar kalkulasi fungsi helper tidak berulang saat re-render
    const columns = React.useMemo(
        () => getOrderColumns({ getStatusStyle, getStatusIcon }),
        []
    );

    return (
        <DashboardAdmin>
            <Head title="Kelola Pesanan - Aksara Adventure" />

            <div className="py-6 min-h-screen">
                <div className="mx-auto max-w-[1400px]">
                    
                    {/* Header Section */}
                    <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                        
                        <div className="relative z-10">
                            <Link 
                                href="/seller/dashboard" 
                                className="inline-flex items-center text-sm font-bold text-orange-500 hover:text-orange-400 mb-3 transition-colors"
                            >
                                <ArrowLeft className="mr-1 h-4 w-4" /> Kembali ke Dashboard
                            </Link>
                            <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
                                Pesanan Masuk <Mountain className="h-6 w-6 text-orange-500" />
                            </h1>
                            <p className="text-gray-400 mt-1">
                                Pantau dan kelola seluruh pesanan gear dari pendaki.
                            </p>
                        </div>
                    </div>

                    {/* Data Table Section */}
                    <div className="bg-gray-900 rounded-3xl border border-gray-800 p-6 shadow-xl dark">
                        <DataTable columns={columns} data={orders} />
                    </div>

                </div>
            </div>
        </DashboardAdmin>
    );
}