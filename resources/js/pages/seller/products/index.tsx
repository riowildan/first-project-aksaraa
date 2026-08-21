import * as React from 'react';
import DashboardAdmin from '@/layouts/dashboard-admin';
import { Head, Link, useForm } from '@inertiajs/react';
import { DataTable } from "@/components/ecommerce/data-tabel-produtcs/data-table";
import { getProductColumns, Product } from "@/components/ecommerce/data-tabel-produtcs/columns";
import { Plus, ArrowLeft, Mountain } from 'lucide-react';
import Swal from 'sweetalert2';

export default function Index({ products = [] }: { products: Product[] }) {
    const { delete: destroy } = useForm();

    const handleDelete = (slug: string) => {
        Swal.fire({
            title: 'Hapus gear ini?',
            text: "Data tidak dapat dikembalikan setelah dihapus!",
            icon: 'warning',
            showCancelButton: true,
            background: '#111827',
            color: '#fff',
            confirmButtonColor: '#f97316',
            cancelButtonColor: '#374151',
            confirmButtonText: 'Ya, Hapus!'
        }).then((result) => {
            if (result.isConfirmed) {
                destroy(`/seller/products/${slug}`);
            }
        });
    };

    const columns = React.useMemo(
        () => getProductColumns({ onDelete: handleDelete }),
        []
    );

    return (
        <DashboardAdmin>
            <Head title="Kelola Inventaris - Aksara Adventure" />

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
                                Kelola Inventaris <Mountain className="h-6 w-6 text-orange-500" />
                            </h1>
                            <p className="text-gray-400 mt-1">
                                Pantau, edit, atau hapus perlengkapan hiking yang Anda jual di Aksara Adventure.
                            </p>
                        </div>
                        <Link 
                            href="/seller/products/create" 
                            className="inline-flex items-center justify-center px-6 py-3 rounded-xl shadow-lg shadow-orange-500/20 text-sm font-bold text-white bg-orange-500 hover:bg-orange-400 focus:outline-none transition-all hover:scale-105 hover:shadow-orange-500/40 relative z-10"
                        >
                            <Plus className="mr-2 h-5 w-5" /> Tambah Gear Baru
                        </Link>
                    </div>

                    {/* Data Table Section */}
                    <div className="bg-gray-900 rounded-3xl border border-gray-800 p-6 shadow-xl dark">
                        <DataTable columns={columns} data={products} />
                    </div>

                </div>
            </div>
        </DashboardAdmin>
    );
}