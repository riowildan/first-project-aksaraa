import * as React from 'react';
import DashboardAdmin from '@/layouts/dashboard-admin';
import { Head, Link, usePage } from '@inertiajs/react';
import { getOrderColumns, Order } from "@/components/ecommerce/data-tabel-orders/columns";
import { DataTable } from "@/components/ecommerce/data-tabel-orders/data-table";
import { Package, ShoppingCart, DollarSign, PlusCircle, List, ArrowRight, TrendingUp } from 'lucide-react';
import { PageProps } from '@/types';
import { formatRupiah } from '@/lib/utils';

interface DashboardProps {
    totalProducts: number;
    totalOrders: number;
    totalRevenue: number;
    recentOrders?: Order[];
}

export default function Dashboard({ 
    totalProducts = 0, 
    totalOrders = 0, 
    totalRevenue = 0, 
    recentOrders = [] 
}: DashboardProps) {
    const { auth } = usePage<PageProps>().props;
    const columns = React.useMemo(() => getOrderColumns(), []);

    return (
        <DashboardAdmin>
            <Head title="Seller Dashboard - Aksara Adventure" />
        
            <div className="py-6 min-h-screen">
                <div className="mx-auto max-w-[1400px]">
                    
                    {/* Welcome Section */}
                    <div className="mb-8 rounded-3xl bg-gray-900 border border-gray-800 p-8 shadow-2xl relative overflow-hidden">
                        
                        {/* Background Accents */}
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-3xl pointer-events-none" />
                        
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-widest uppercase mb-4">
                                <TrendingUp className="w-3.5 h-3.5" />
                                Ringkasan Toko
                            </div>
                            <h1 className="mb-2 text-3xl font-black tracking-tight text-white">Dashboard Penjual</h1>
                            <p className="text-gray-400 max-w-xl text-base">
                                Selamat datang kembali, <span className="text-white font-bold">{auth.user.name}</span>! Kelola produk hiking Anda, pantau pendapatan, dan penuhi pesanan pendaki dengan mudah.
                            </p>
                            
                            <div className="mt-8 flex flex-wrap gap-4">
                                <Link href="/seller/products/create" className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-bold text-white bg-orange-500 hover:bg-orange-400 focus:outline-none transition-all shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5">
                                    <PlusCircle className="mr-2 h-5 w-5" /> Tambah Produk Gear
                                </Link>
                                <Link href="/seller/products" className="inline-flex items-center justify-center px-5 py-2.5 border border-gray-700 rounded-xl text-sm font-bold text-gray-300 bg-gray-800 hover:bg-gray-700 focus:outline-none transition-all hover:-translate-y-0.5">
                                    <List className="mr-2 h-5 w-5" /> Kelola Inventaris
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* Total Revenue */}
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl transition-all hover:border-gray-700 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-green-500/10 rounded-full blur-2xl group-hover:bg-green-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Pendapatan</h3>
                                    <div className="rounded-xl bg-gray-800 p-3 border border-gray-700 group-hover:border-green-500/50 transition-colors">
                                        <DollarSign className="h-5 w-5 text-green-400" />
                                    </div>
                                </div>
                                <div className="text-3xl font-black text-white">{formatRupiah(totalRevenue)}</div>
                                <div className="mt-2 flex items-center text-xs text-green-400 font-medium">
                                    <TrendingUp className="mr-1 h-3.5 w-3.5" /> Total penghasilan toko
                                </div>
                            </div>
                        </div>

                        {/* Total Orders */}
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl transition-all hover:border-gray-700 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Total Pesanan</h3>
                                    <div className="rounded-xl bg-gray-800 p-3 border border-gray-700 group-hover:border-orange-500/50 transition-colors">
                                        <ShoppingCart className="h-5 w-5 text-orange-400" />
                                    </div>
                                </div>
                                <div className="text-3xl font-black text-white">{totalOrders}</div>
                                <Link href="/seller/orders" className="mt-2 flex items-center text-xs text-orange-400 font-medium hover:text-orange-300">
                                    Lihat semua pesanan <ArrowRight className="ml-1 h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>

                        {/* Total Products */}
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl transition-all hover:border-gray-700 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Produk Aktif</h3>
                                    <div className="rounded-xl bg-gray-800 p-3 border border-gray-700 group-hover:border-purple-500/50 transition-colors">
                                        <Package className="h-5 w-5 text-purple-400" />
                                    </div>
                                </div>
                                <div className="text-3xl font-black text-white">{totalProducts}</div>
                                <Link href="/seller/products" className="mt-2 flex items-center text-xs text-purple-400 font-medium hover:text-purple-300">
                                    Kelola katalog <ArrowRight className="ml-1 h-3.5 w-3.5" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Recent Orders Section via DataTable */}
                    <div className="rounded-2xl border border-gray-800 bg-gray-900 shadow-xl overflow-hidden">
                        <div className="border-b border-gray-800 bg-gray-900/50 px-6 py-5 flex justify-between items-center">
                            <h3 className="text-lg font-bold text-white">Pesanan Terbaru</h3>
                            <Link href="/seller/orders" className="text-sm font-semibold text-orange-500 hover:text-orange-400 transition-colors">
                                Lihat Semua
                            </Link>
                        </div>
                        
                        <div className="p-6">
                            <div className="dark"> {/* Force dark mode for data table children if they rely on it */}
                                <DataTable 
                                    columns={columns} 
                                    data={recentOrders}
                                    initialVisibility={{
                                        created_at: false, 
                                        actions: false     
                                    }}
                                    showSearch={false}     
                                    showPagination={false} 
                                />
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </DashboardAdmin>
    );
}