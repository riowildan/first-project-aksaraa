import React from 'react';
import EcommerceLayout from '@/layouts/ecommerce-layout';
import { Link } from '@inertiajs/react';
import { Minus, Plus, Trash2, ArrowRight, Mountain, ShoppingCart } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image: string;
}

interface CartProps {
    cartItems?: CartItem[];
}

export default function Cart({ cartItems = [] }: CartProps) {
    const items = cartItems || [];

    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

    return (
        <EcommerceLayout title="Keranjang Belanja">
            <div className="bg-gray-950 min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="bg-orange-500/20 p-2 rounded-xl">
                            <ShoppingCart className="h-8 w-8 text-orange-500" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tight text-white">Keranjang Basecamp</h1>
                    </div>
                    
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                        <div className="lg:col-span-7">
                            {items.length === 0 ? (
                                <div className="text-center py-16 bg-gray-900 rounded-3xl shadow-xl border border-gray-800 animate-slide-in-right relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent pointer-events-none" />
                                    <Mountain className="h-16 w-16 text-gray-700 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-white mb-2">Keranjang Anda masih kosong</h3>
                                    <p className="text-gray-400 mb-8 max-w-md mx-auto">Sepertinya Anda belum memilih gear untuk petualangan selanjutnya. Mari mulai eksplorasi!</p>
                                    <Link href="/shop" className="inline-flex items-center justify-center px-8 py-3 rounded-xl shadow-lg shadow-orange-500/20 text-base font-bold text-white bg-orange-600 hover:bg-orange-500 hover:scale-105 hover:-translate-y-1 transition-all">
                                        Eksplorasi Gear Sekarang
                                    </Link>
                                </div>
                            ) : (
                                <ul className="border-t border-b border-gray-800 divide-y divide-gray-800">
                                    {items.map((item, idx) => (
                                        <li key={item.id} className="flex py-6 sm:py-10 animate-fade-in-up hover:bg-gray-900/50 transition-colors rounded-xl px-4 group" style={{ animationDelay: `${idx * 0.1}s` }}>
                                            <div className="flex-shrink-0 overflow-hidden rounded-xl border border-gray-800 bg-gray-900">
                                                <img
                                                    src={item.image}
                                                    alt={item.name}
                                                    className="w-24 h-24 rounded-lg object-center object-cover sm:w-32 sm:h-32 group-hover:scale-110 transition-transform duration-500 opacity-80 group-hover:opacity-100"
                                                />
                                            </div>

                                            <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                                                <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                                    <div>
                                                        <div className="flex justify-between">
                                                            <h3 className="text-base font-bold">
                                                                <Link href="#" className="text-white hover:text-orange-500 transition-colors">
                                                                    {item.name}
                                                                </Link>
                                                            </h3>
                                                        </div>
                                                        <p className="mt-1 text-sm font-black text-orange-400">{formatRupiah(item.price)}</p>
                                                    </div>

                                                    <div className="mt-4 sm:mt-0 sm:pr-9">
                                                        <div className="flex items-center border border-gray-700 rounded-lg w-fit bg-gray-900">
                                                            <Link 
                                                                href={`/buyer/cart/${item.id}`} 
                                                                method="patch" 
                                                                data={{ quantity: Math.max(1, item.quantity - 1) }}
                                                                className="p-2 text-gray-400 hover:text-orange-500 hover:bg-gray-800 rounded-l-lg transition-colors"
                                                                preserveScroll
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </Link>
                                                            <span className="px-4 py-2 text-sm font-black text-white text-center min-w-[3rem]">
                                                                {item.quantity}
                                                            </span>
                                                            <Link 
                                                                href={`/buyer/cart/${item.id}`} 
                                                                method="patch" 
                                                                data={{ quantity: item.quantity + 1 }}
                                                                className="p-2 text-gray-400 hover:text-orange-500 hover:bg-gray-800 rounded-r-lg transition-colors"
                                                                preserveScroll
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </Link>
                                                        </div>
                                                        <div className="absolute top-0 right-0">
                                                            <Link
                                                                href={`/buyer/cart/${item.id}`}
                                                                method="delete"
                                                                className="-m-2 p-2 inline-flex text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-colors"
                                                                preserveScroll
                                                            >
                                                                <span className="sr-only">Hapus</span>
                                                                <Trash2 className="h-5 w-5" />
                                                            </Link>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="mt-4 flex text-sm text-gray-400 space-x-2">
                                                    <span>Subtotal: <span className="font-bold text-white">{formatRupiah(item.price * item.quantity)}</span></span>
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Order summary */}
                        <div className="mt-16 bg-gray-900 rounded-3xl px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5 border border-gray-800 shadow-2xl animate-slide-in-right hover:border-gray-700 transition-colors relative overflow-hidden">
                            <div className="absolute -right-10 -top-10 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                            
                            <h2 className="text-lg font-black text-white mb-6 relative inline-block">
                                Ringkasan Belanja
                                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></span>
                            </h2>
                            
                            <dl className="mt-8 space-y-4 relative z-10">
                                <div className="flex items-center justify-between">
                                    <dt className="text-sm text-gray-400">Total Harga Gear</dt>
                                    <dd className="text-sm font-bold text-white">{formatRupiah(subtotal)}</dd>
                                </div>
                                <div className="border-t border-gray-800 pt-4 flex items-center justify-between">
                                    <dt className="flex items-center text-sm text-gray-400">
                                        <span>Estimasi Ongkos Kirim</span>
                                    </dt>
                                    <dd className="text-sm font-bold text-orange-400">Dihitung saat checkout</dd>
                                </div>
                                <div className="border-t border-gray-700 pt-4 flex items-center justify-between bg-gray-800/50 -mx-6 px-6 py-5 mt-4 rounded-b-3xl">
                                    <dt className="text-base font-black text-white">Total Tagihan</dt>
                                    <dd className="text-xl font-black text-orange-500">{formatRupiah(subtotal)}</dd>
                                </div>
                            </dl>

                            <div className="mt-6 relative z-10">
                                <Link
                                    href="/buyer/checkout"
                                    className={`w-full flex items-center justify-center px-4 py-4 rounded-xl shadow-lg text-base font-black transition-all group ${
                                        items.length === 0
                                            ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                                            : 'bg-orange-600 text-white hover:bg-orange-500 hover:shadow-orange-500/30 hover:-translate-y-1'
                                    }`}
                                >
                                    Lanjut ke Checkout
                                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </EcommerceLayout>
    );
}
