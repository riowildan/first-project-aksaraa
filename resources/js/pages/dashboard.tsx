import EcommerceLayout from '@/layouts/ecommerce-layout';
import { PageProps } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, Heart, Package, ShoppingCart, Mountain } from 'lucide-react';


export default function Dashboard() {
    const { auth } = usePage<PageProps>().props;

    const formatRupiah = (number: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(number);
    };

    return (
        <EcommerceLayout>
            <Head title="Dashboard Pembeli - Aksara Adventure" />

            <div className="py-12 bg-gray-950 min-h-[80vh]">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {/* Welcome Section */}
                    <div className="mb-8 rounded-3xl bg-gray-900 border border-gray-800 p-8 shadow-2xl relative overflow-hidden">
                        
                        {/* Background Accents */}
                        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent pointer-events-none" />
                        <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 blur-3xl pointer-events-none" />
                        
                        <div className="relative z-10">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-400 text-xs font-bold tracking-widest uppercase mb-4">
                                <Mountain className="w-3.5 h-3.5" />
                                Basecamp Pendaki
                            </div>
                            <h1 className="mb-2 text-3xl font-black tracking-tight text-white">Selamat Datang, {auth.user.name}!</h1>
                            <p className="text-gray-400 max-w-xl text-base">
                                Kelola pesanan perlengkapan, daftar keinginan gear, dan keranjang belanja Anda di satu tempat. Siapkan diri untuk petualangan selanjutnya.
                            </p>
                        </div>
                    </div>

                    {/* Quick Action Cards */}
                    <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
                        {/* My Orders */}
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl transition-all hover:border-gray-700 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl group-hover:bg-orange-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="rounded-xl bg-gray-800 p-3 border border-gray-700 group-hover:border-orange-500/50 transition-colors">
                                        <Package className="h-6 w-6 text-orange-400" />
                                    </div>
                                </div>
                                <h3 className="mb-1 text-lg font-bold text-white">
                                    Pesanan Saya
                                </h3>
                                <p className="mb-4 text-sm text-gray-400">
                                    Lacak status pengiriman gear Anda
                                </p>
                                <Link
                                    href="/buyer/orders"
                                    className="flex items-center text-sm font-bold text-orange-500 hover:text-orange-400"
                                >
                                    Lihat Pesanan <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </div>
                        </div>

                        {/* My Wishlist */}
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl transition-all hover:border-gray-700 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-red-500/10 rounded-full blur-2xl group-hover:bg-red-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="rounded-xl bg-gray-800 p-3 border border-gray-700 group-hover:border-red-500/50 transition-colors">
                                        <Heart className="h-6 w-6 text-red-400" />
                                    </div>
                                </div>
                                <h3 className="mb-1 text-lg font-bold text-white">
                                    Daftar Keinginan
                                </h3>
                                <p className="mb-4 text-sm text-gray-400">
                                    Lihat gear yang ingin Anda beli
                                </p>
                                <Link
                                    href="/buyer/wishlist"
                                    className="flex items-center text-sm font-bold text-red-400 hover:text-red-300"
                                >
                                    Lihat Wishlist <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </div>
                        </div>

                        {/* My Cart */}
                        <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6 shadow-xl transition-all hover:border-gray-700 group relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all" />
                            <div className="relative z-10">
                                <div className="mb-4 flex items-center justify-between">
                                    <div className="rounded-xl bg-gray-800 p-3 border border-gray-700 group-hover:border-blue-500/50 transition-colors">
                                        <ShoppingCart className="h-6 w-6 text-blue-400" />
                                    </div>
                                </div>
                                <h3 className="mb-1 text-lg font-bold text-white">
                                    Keranjang
                                </h3>
                                <p className="mb-4 text-sm text-gray-400">
                                    Lanjut ke pembayaran checkout
                                </p>
                                <Link
                                    href="/buyer/cart"
                                    className="flex items-center text-sm font-bold text-blue-400 hover:text-blue-300"
                                >
                                    Ke Keranjang <ArrowRight className="ml-1 h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </EcommerceLayout>
    );
}
