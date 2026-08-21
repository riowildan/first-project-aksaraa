import React from 'react';
import EcommerceLayout from '@/layouts/ecommerce-layout';
import { useForm, Link } from '@inertiajs/react';
import { CreditCard, Truck, AlertCircle, Mountain } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';
import { z } from 'zod';

const checkoutSchema = z.object({
    shipping_name: z.string().min(1, { message: 'Nama belum terisi' }),
    shipping_phone: z.string().min(1, { message: 'Nomor telepon wajib diisi' }),
    shipping_address: z.string().min(1, { message: 'Alamat lengkap wajib diisi' }),
    payment_method: z.enum(['transfer', 'cod'])
});

export default function Checkout({ cartItems = [] }: { cartItems?: any[] }) {
    const items = cartItems || [];
    
    const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shippingCost = 150000;
    const total = subtotal + shippingCost;

    const { data, setData, post, processing, errors, setError, clearErrors } = useForm({
        shipping_name: '',
        shipping_phone: '',
        shipping_address: '',
        payment_method: 'transfer' // default to transfer
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        clearErrors();

        const result = checkoutSchema.safeParse(data);
        if (!result.success) {
            result.error.issues.forEach((issue) => {
                return setError(issue.path[0] as keyof typeof data, issue.message);
            });
            return;
        }

        post('/buyer/checkout');
    };

    return (
        <EcommerceLayout title="Checkout">
            <div className="bg-gray-950 min-h-screen py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="bg-orange-500/20 p-2 rounded-xl border border-orange-500/30">
                            <Mountain className="h-8 w-8 text-orange-500" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tight text-white">Checkout Gear</h1>
                    </div>
                    
                    <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                        <div className="lg:col-span-7">
                            <form onSubmit={submit} className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 p-6 sm:p-8 animate-slide-in-right relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
                                
                                <h2 className="text-xl font-black text-white mb-6 flex items-center relative z-10">
                                    <div className="bg-orange-500/20 p-2 rounded-lg mr-3">
                                        <Truck className="h-5 w-5 text-orange-500" />
                                    </div>
                                    Informasi Pengiriman Basecamp
                                </h2>
                                
                                <div className="space-y-6 relative z-10">
                                    <div>
                                        <label htmlFor="shipping_name" className="block text-sm font-bold text-gray-400 mb-1">Nama Penerima</label>
                                        <input
                                            type="text"
                                            id="shipping_name"
                                            name="shipping_name"
                                            value={data.shipping_name}
                                            onChange={e => setData('shipping_name', e.target.value)}
                                            className="mt-1 block w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all hover:border-gray-600"
                                            placeholder="Nama Lengkap"
                                        />
                                        {errors.shipping_name && (
                                            <p className="mt-2 text-sm text-red-500 flex items-center animate-fade-in-up">
                                                <AlertCircle className="h-4 w-4 mr-1" />
                                                {errors.shipping_name}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="shipping_phone" className="block text-sm font-bold text-gray-400 mb-1">Nomor Handphone</label>
                                        <input
                                            type="tel"
                                            id="shipping_phone"
                                            name="shipping_phone"
                                            value={data.shipping_phone}
                                            onChange={e => setData('shipping_phone', e.target.value)}
                                            className="mt-1 block w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all hover:border-gray-600"
                                            placeholder="+62 812-3456-7890"
                                        />
                                        {errors.shipping_phone && (
                                            <p className="mt-2 text-sm text-red-500 flex items-center animate-fade-in-up">
                                                <AlertCircle className="h-4 w-4 mr-1" />
                                                {errors.shipping_phone}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label htmlFor="shipping_address" className="block text-sm font-bold text-gray-400 mb-1">Alamat Lengkap</label>
                                        <textarea
                                            id="shipping_address"
                                            name="shipping_address"
                                            rows={3}
                                            value={data.shipping_address}
                                            onChange={e => setData('shipping_address', e.target.value)}
                                            className="mt-1 block w-full bg-gray-950 border border-gray-700 text-white rounded-xl py-3 px-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all hover:border-gray-600"
                                            placeholder="Jln. Pendaki No. 1, Kota, Provinsi, Kode Pos"
                                        />
                                        {errors.shipping_address && (
                                            <p className="mt-2 text-sm text-red-500 flex items-center animate-fade-in-up">
                                                <AlertCircle className="h-4 w-4 mr-1" />
                                                {errors.shipping_address}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <hr className="my-8 border-gray-800 relative z-10" />

                                <h2 className="text-xl font-black text-white mb-6 flex items-center relative z-10">
                                    <div className="bg-orange-500/20 p-2 rounded-lg mr-3">
                                        <CreditCard className="h-5 w-5 text-orange-500" />
                                    </div>
                                    Metode Pembayaran
                                </h2>

                                <div className="space-y-4 relative z-10">
                                    <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all hover:bg-gray-800 ${data.payment_method === 'transfer' ? 'border-orange-500 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.1)]' : 'border-gray-700 bg-gray-950'}`}>
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="transfer"
                                            checked={data.payment_method === 'transfer'}
                                            onChange={e => setData('payment_method', e.target.value)}
                                            className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-600 bg-gray-800 transition-colors"
                                        />
                                        <div className="ml-4">
                                            <span className={`block text-sm font-bold ${data.payment_method === 'transfer' ? 'text-white' : 'text-gray-300'}`}>Transfer Bank</span>
                                            <span className={`block text-xs mt-0.5 ${data.payment_method === 'transfer' ? 'text-orange-300' : 'text-gray-500'}`}>Transfer langsung ke rekening Aksara Adventure</span>
                                        </div>
                                    </label>

                                    <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition-all hover:bg-gray-800 ${data.payment_method === 'cod' ? 'border-orange-500 bg-orange-500/10 shadow-[0_0_15px_rgba(249,115,22,0.1)]' : 'border-gray-700 bg-gray-950'}`}>
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="cod"
                                            checked={data.payment_method === 'cod'}
                                            onChange={e => setData('payment_method', e.target.value)}
                                            className="h-4 w-4 text-orange-500 focus:ring-orange-500 border-gray-600 bg-gray-800 transition-colors"
                                        />
                                        <div className="ml-4">
                                            <span className={`block text-sm font-bold ${data.payment_method === 'cod' ? 'text-white' : 'text-gray-300'}`}>Bayar di Tempat (COD)</span>
                                            <span className={`block text-xs mt-0.5 ${data.payment_method === 'cod' ? 'text-orange-300' : 'text-gray-500'}`}>Bayar ke kurir saat gear tiba di tujuan</span>
                                        </div>
                                    </label>
                                    {errors.payment_method && (
                                        <p className="mt-2 text-sm text-red-500 flex items-center animate-fade-in-up">
                                            <AlertCircle className="h-4 w-4 mr-1" />
                                            {errors.payment_method}
                                        </p>
                                    )}
                                </div>

                                <div className="mt-8 relative z-10">
                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className={`w-full flex items-center justify-center px-6 py-4 rounded-xl shadow-lg shadow-orange-500/20 text-base font-black text-white bg-orange-600 hover:bg-orange-500 focus:outline-none transition-all ${processing ? 'opacity-70 cursor-not-allowed' : 'hover:-translate-y-1 hover:shadow-orange-500/40'}`}
                                    >
                                        {processing ? 'Memproses Pesanan...' : 'Buat Pesanan Sekarang'}
                                    </button>
                                </div>
                            </form>
                        </div>

                        <div className="mt-16 bg-gray-900 rounded-3xl px-4 py-6 sm:p-6 lg:p-8 lg:mt-0 lg:col-span-5 border border-gray-800 shadow-xl sticky top-8 animate-fade-in-up delay-100">
                            <h2 className="text-lg font-black text-white mb-6 relative inline-block">
                                Ringkasan Pesanan
                                <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-gradient-to-r from-orange-500 to-orange-300 rounded-full"></span>
                            </h2>
                            
                            <div className="flow-root mt-4">
                                <ul className="-my-4 divide-y divide-gray-800">
                                    {items.map((item) => (
                                        <li key={item.id} className="flex items-center py-4 hover:bg-gray-800/50 transition-colors rounded-xl px-2 -mx-2">
                                            <div className="flex-1 min-w-0 pr-4">
                                                <h4 className="text-sm font-bold text-white truncate">{item.name}</h4>
                                                <p className="text-xs text-gray-500 mt-1">Jumlah: {item.quantity}</p>
                                            </div>
                                            <div className="ml-2 flex-shrink-0 text-sm font-black text-orange-400">
                                                {formatRupiah(item.price * item.quantity)}
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <dl className="mt-6 border-t border-gray-800 pt-6 space-y-4">
                                <div className="flex items-center justify-between">
                                    <dt className="text-sm text-gray-400">Subtotal Gear</dt>
                                    <dd className="text-sm font-bold text-white">{formatRupiah(subtotal)}</dd>
                                </div>
                                <div className="flex items-center justify-between">
                                    <dt className="text-sm text-gray-400">Ongkos Kirim</dt>
                                    <dd className="text-sm font-bold text-green-400">{formatRupiah(shippingCost)}</dd>
                                </div>
                                <div className="border-t border-gray-800 pt-4 flex items-center justify-between bg-gray-950 -mx-8 px-8 py-5 mt-4 rounded-b-3xl">
                                    <dt className="text-base font-black text-white">Total Bayar</dt>
                                    <dd className="text-xl font-black text-orange-500">{formatRupiah(total)}</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                </div>
            </div>
        </EcommerceLayout>
    );
}
