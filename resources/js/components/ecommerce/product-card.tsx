import React from 'react';
import { Link } from '@inertiajs/react';

interface ProductImage {
    id: number;
    image_path: string;
    is_primary: boolean;
}

interface ProductCategory {
    id: number;
    name: string;
    slug: string;
}

export interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    discount_price: number | null;
    images: ProductImage[];
    category?: ProductCategory;
}

interface ProductCardProps {
    product: Product;
}

const formatRupiah = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(amount);
};

export default function ProductCard({ product }: ProductCardProps) {
    const primaryImage = product.images?.find(img => img.is_primary) || product.images?.[0];
    const isSale = product.discount_price !== null && product.discount_price < product.price;

    return (
        <Link 
            href={`/product/${product.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-gray-900 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(249,115,22,0.2)] border border-gray-800 hover:border-orange-500/40"
        >
            {/* Image container with zoom on hover */}
            <div className="relative aspect-[4/5] overflow-hidden bg-gray-800/50">
                {primaryImage ? (
                    <img
                        src={`/storage/${primaryImage.image_path}`}
                        alt={product.name}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gray-800 text-gray-600 font-medium">
                        No Image
                    </div>
                )}
                
                {/* SALE badge */}
                {isSale && (
                    <div className="absolute left-4 top-4 overflow-hidden rounded-full bg-orange-500 px-3 py-1 text-xs font-bold text-white shadow-[0_4px_12px_rgba(249,115,22,0.4)] z-10">
                        <span className="relative z-10 tracking-wider">SALE</span>
                        <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/30 to-transparent" />
                    </div>
                )}

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-orange-900/0 transition-colors duration-300 group-hover:bg-orange-900/10" />
                
                {/* Quick action overlay */}
                <div className="absolute inset-x-0 bottom-0 translate-y-full bg-gradient-to-t from-gray-950/90 via-gray-900/60 to-transparent p-4 transition-transform duration-300 ease-out group-hover:translate-y-0 text-white flex justify-center backdrop-blur-[2px]">
                    <span className="font-bold text-sm tracking-widest uppercase text-orange-300">Lihat Detail</span>
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
                {product.category && (
                    <span className="mb-2 text-xs font-bold tracking-widest text-orange-500 uppercase">
                        {product.category.name}
                    </span>
                )}
                
                <h3 className="text-base font-semibold text-gray-100 line-clamp-2 mb-3 group-hover:text-orange-400 transition-colors duration-300">
                    {product.name}
                </h3>
                
                <div className="mt-auto flex items-end gap-2.5">
                    {isSale ? (
                        <>
                            <span className="text-xl font-extrabold text-orange-400 group-hover:text-orange-300 transition-colors duration-300">
                                {formatRupiah(product.discount_price!)}
                            </span>
                            <span className="text-sm font-medium text-gray-600 line-through mb-0.5">
                                {formatRupiah(product.price)}
                            </span>
                        </>
                    ) : (
                        <span className="text-xl font-extrabold text-white group-hover:text-orange-400 transition-colors duration-300">
                            {formatRupiah(product.price)}
                        </span>
                    )}
                </div>
            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes shimmer {
                    100% { transform: translateX(100%); }
                }
            `}} />
        </Link>
    );
}
