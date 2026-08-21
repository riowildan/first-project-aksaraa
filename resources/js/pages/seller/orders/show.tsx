import EcommerceLayout from '@/layouts/ecommerce-layout';
import { Head, useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Clock, Package, CheckCircle, XCircle, User, Calendar, MapPin, Tag } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

export default function Show({ order }: { order: any }) {
    // Make sure we have a fallback for order
    const currentOrder = order || { id: '', status: '', items: [], customer_name: '', created_at: '', total_amount: 0 };
    
    const { data, setData, put, processing } = useForm({
        status: currentOrder.status || 'diproses'
    });

    const updateStatus = (newStatus: string) => {
        setData('status', newStatus);
        put(`/seller/orders/${currentOrder.id}`);
    };

    const getStatusStyle = (status: string) => {
        switch (status) {
            case 'diproses': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
            case 'dikirim': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
            case 'selesai': return 'bg-green-500/20 text-green-400 border-green-500/30';
            case 'dibatalkan': return 'bg-red-500/20 text-red-400 border-red-500/30';
            default: return 'bg-gray-800 text-gray-400 border-gray-700';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'diproses': return <Clock className="w-4 h-4 mr-1.5" />;
            case 'dikirim': return <Package className="w-4 h-4 mr-1.5" />;
            case 'selesai': return <CheckCircle className="w-4 h-4 mr-1.5" />;
            case 'dibatalkan': return <XCircle className="w-4 h-4 mr-1.5" />;
            default: return <Clock className="w-4 h-4 mr-1.5" />;
        }
    };

    const items = currentOrder.items || currentOrder.order_items || [];

    return (
        <EcommerceLayout>
            <Head title={`Pesanan #${currentOrder.order_number || currentOrder.id}`} />

            <div className="py-6 min-h-screen">
                <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
                    
                    {/* Header Section */}
                    <div className="mb-6 flex flex-col items-start gap-4 bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-48 h-48 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
                        
                        <div className="relative z-10 w-full">
                            <Link href="/seller/orders" className="inline-flex items-center text-sm font-bold text-orange-500 hover:text-orange-400 transition-colors mb-4">
                                <ArrowLeft className="mr-1 h-4 w-4" /> Kembali ke Daftar Pesanan
                            </Link>
                            <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                <div>
                                    <h1 className="text-3xl font-black tracking-tight text-white flex items-center flex-wrap gap-3">
                                        Pesanan #{currentOrder.order_number || currentOrder.id}
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold border shadow-sm ${getStatusStyle(data.status)}`}>
                                            {getStatusIcon(data.status)}
                                            <span className="capitalize">{data.status}</span>
                                        </span>
                                    </h1>
                                    <p className="text-gray-400 text-sm mt-2 flex items-center gap-2 font-medium">
                                        <Calendar className="w-4 h-4 text-gray-500" /> Dibuat pada {currentOrder.created_at ? new Date(currentOrder.created_at).toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' }) : 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        
                        {/* Left Column - Order Items */}
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 overflow-hidden">
                                <div className="border-b border-gray-800 px-6 py-5 bg-gray-950/50">
                                    <h3 className="text-lg font-black text-white flex items-center gap-2">
                                        <Package className="w-5 h-5 text-orange-500" /> Item Perlengkapan
                                    </h3>
                                </div>
                                <div className="p-0">
                                    {items.length > 0 ? (
                                        <ul className="divide-y divide-gray-800">
                                            {items.map((item: any, i: number) => (
                                                <li key={i} className="p-6 flex items-center gap-4 hover:bg-gray-800/50 transition-colors">
                                                    <div className="h-16 w-16 bg-gray-800 rounded-xl flex items-center justify-center flex-shrink-0 border border-gray-700 overflow-hidden p-1">
                                                        {item.product?.images?.[0] ? (
                                                            <img src={`/storage/${item.product.images[0].image_path}`} alt={item.product.name} className="h-full w-full object-cover rounded-lg" />
                                                        ) : (
                                                            <Tag className="w-6 h-6 text-gray-600" />
                                                        )}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-bold text-white text-base">{item.product_name || item.name || item.product?.name || 'Produk'}</h4>
                                                        <p className="text-sm text-gray-500 mt-1">Kuantitas: <span className="font-bold text-gray-300">{item.quantity || item.qty}</span></p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-black text-orange-400 text-lg">{formatRupiah(item.price)}</p>
                                                        {item.quantity > 1 && (
                                                            <p className="text-xs text-gray-500 mt-1">Total: {formatRupiah(item.price * (item.quantity || item.qty))}</p>
                                                        )}
                                                    </div>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <div className="p-12 text-center text-gray-500">
                                            <Tag className="w-12 h-12 text-gray-700 mx-auto mb-3" />
                                            <p className="font-bold">Tidak ada item ditemukan.</p>
                                        </div>
                                    )}
                                </div>
                                <div className="bg-gray-950/50 border-t border-gray-800 p-6">
                                    <div className="flex justify-between items-center text-xl">
                                        <span className="font-black text-white">Total Tagihan</span>
                                        <span className="font-black text-orange-500">{formatRupiah(currentOrder.total_amount || currentOrder.total || 0)}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Customer & Actions */}
                        <div className="space-y-6">
                            
                            {/* Update Status */}
                            <div className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 overflow-hidden relative">
                                <div className="border-b border-gray-800 px-6 py-5 bg-orange-500/10">
                                    <h3 className="text-lg font-black text-orange-500 flex items-center gap-2">
                                        <Clock className="w-5 h-5" /> Update Status Pesanan
                                    </h3>
                                </div>
                                <div className="p-6 relative z-10">
                                    <div className="flex flex-col gap-3">
                                        <button 
                                            disabled={processing || data.status === 'diproses'}
                                            onClick={() => updateStatus('diproses')}
                                            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all border ${data.status === 'diproses' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30 shadow-inner' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700 hover:text-white'}`}
                                        >
                                            <Clock className="w-4 h-4 inline mr-2" /> Tandai Sedang Diproses
                                        </button>
                                        <button 
                                            disabled={processing || data.status === 'dikirim'}
                                            onClick={() => updateStatus('dikirim')}
                                            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all border ${data.status === 'dikirim' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30 shadow-inner' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700 hover:text-white'}`}
                                        >
                                            <Package className="w-4 h-4 inline mr-2" /> Tandai Sedang Dikirim
                                        </button>
                                        <button 
                                            disabled={processing || data.status === 'selesai'}
                                            onClick={() => updateStatus('selesai')}
                                            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all border ${data.status === 'selesai' ? 'bg-green-500/20 text-green-400 border-green-500/30 shadow-inner' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-gray-700 hover:text-white'}`}
                                        >
                                            <CheckCircle className="w-4 h-4 inline mr-2" /> Tandai Selesai (Diterima)
                                        </button>
                                        <div className="my-2 border-t border-gray-800"></div>
                                        <button 
                                            disabled={processing || data.status === 'dibatalkan'}
                                            onClick={() => updateStatus('dibatalkan')}
                                            className={`w-full py-3 px-4 rounded-xl font-bold text-sm transition-all border ${data.status === 'dibatalkan' ? 'bg-red-500/20 text-red-400 border-red-500/30 shadow-inner' : 'bg-gray-800 text-gray-400 border-gray-700 hover:bg-red-500/10 hover:border-red-500/30 hover:text-red-400'}`}
                                        >
                                            <XCircle className="w-4 h-4 inline mr-2" /> Batalkan Pesanan
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Customer Details */}
                            <div className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 overflow-hidden">
                                <div className="border-b border-gray-800 px-6 py-5 bg-gray-950/50">
                                    <h3 className="text-lg font-black text-white flex items-center gap-2">
                                        <User className="w-5 h-5 text-orange-500" /> Detail Pendaki (Pembeli)
                                    </h3>
                                </div>
                                <div className="p-6 space-y-5">
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Nama</p>
                                        <p className="font-bold text-white text-base">{currentOrder.shipping_name || currentOrder.customer_name || currentOrder.user?.name || 'Anonim'}</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-1">Kontak</p>
                                        <p className="text-gray-300">{currentOrder.shipping_phone || currentOrder.user?.phone || 'Tidak ada nomor telepon'}</p>
                                        <p className="text-gray-400 text-sm mt-0.5">{currentOrder.user?.email || 'Tidak ada email'}</p>
                                    </div>
                                    <div className="pt-4 border-t border-gray-800">
                                        <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-2 flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-orange-500" /> Alamat Pengiriman Basecamp</p>
                                        <p className="text-gray-300 text-sm leading-relaxed bg-gray-800/50 p-4 rounded-xl border border-gray-700 font-medium">
                                            {currentOrder.shipping_address || 'Tidak ada alamat pengiriman.'}
                                        </p>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </EcommerceLayout>
    );
}
