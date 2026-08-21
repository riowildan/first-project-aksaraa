import React from 'react';
import EcommerceLayout from '@/layouts/ecommerce-layout';
import ProductCard from '@/components/ecommerce/product-card';
import { Heart, Compass } from 'lucide-react';
import { Link } from '@inertiajs/react';

export default function Wishlist({ wishlistItems = [] }: { wishlistItems?: any[] }) {
    const items = wishlistItems || [];

    return (
        <EcommerceLayout title="Daftar Keinginan - Aksara Adventure">
            <div className="bg-gray-950 min-h-[80vh] py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <div className="bg-red-500/20 p-2 rounded-xl">
                                <Heart className="h-8 w-8 text-red-500 fill-red-500/20" />
                            </div>
                            <h1 className="text-3xl font-black tracking-tight text-white">Daftar Keinginan</h1>
                        </div>
                        <span className="text-sm font-bold bg-red-500/20 text-red-400 py-1.5 px-4 rounded-full border border-red-500/30">
                            {items.length} Gear Tersimpan
                        </span>
                    </div>
                    
                    {items.length === 0 ? (
                        <div className="text-center py-20 bg-gray-900 rounded-3xl shadow-xl border border-gray-800 animate-slide-in-right relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
                            <Compass className="h-16 w-16 text-gray-700 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">Daftar keinginan masih kosong</h3>
                            <p className="text-gray-400 mb-8 max-w-md mx-auto">Simpan gear yang Anda minati di sini agar mudah ditemukan saat persiapan pendakian nanti.</p>
                            <Link href="/shop" className="inline-flex items-center justify-center px-8 py-3 rounded-xl shadow-lg shadow-orange-500/20 text-base font-bold text-white bg-orange-600 hover:bg-orange-500 hover:scale-105 hover:-translate-y-1 transition-all">
                                Mulai Jelajahi Gear
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {items.map((product, idx) => (
                                <div key={product.id} className="animate-fade-in-up" style={{ animationDelay: `${idx * 0.15}s` }}>
                                    <ProductCard
                                        product={{
                                            id: product.id,
                                            name: product.name,
                                            slug: product.slug,
                                            price: product.price,
                                            discount_price: product.discountPrice,
                                            images: product.image ? [{ id: 0, image_path: product.image.replace('/storage/', ''), is_primary: true }] : [],
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </EcommerceLayout>
    );
}
