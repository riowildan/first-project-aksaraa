import React from 'react';
import { Link } from '@inertiajs/react';

interface Category {
    id: number;
    name: string;
    slug: string;
    image?: string;
    products_count?: number;
}

interface CategoryCardProps {
    category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
    return (
        <Link 
            href={`/shop?category=${category.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl bg-gray-900 shadow-sm hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 transition-all duration-300 ease-out border border-gray-800 hover:border-orange-500/40"
        >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-gray-800">
                {category.image ? (
                    <img
                        src={`/storage/${category.image}`}
                        alt={category.name}
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-in-out group-hover:scale-110"
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-gray-800 to-gray-900">
                        <span className="text-5xl font-bold text-orange-500/30">{category.name.charAt(0)}</span>
                    </div>
                )}
                
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/95 via-gray-900/50 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />
            </div>
            
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <h3 className="text-xl font-bold text-white tracking-wide transition-transform duration-300 group-hover:-translate-y-2 drop-shadow-md">
                    {category.name}
                </h3>
                
                {/* Count badge */}
                <div className="mt-3 overflow-hidden h-8 flex items-center justify-center">
                    <span className="translate-y-8 rounded-full bg-orange-500/20 backdrop-blur-md px-4 py-1.5 text-xs font-bold text-orange-300 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 border border-orange-500/30 shadow-lg">
                        {category.products_count !== undefined ? `${category.products_count} Produk` : 'Belanja Sekarang'}
                    </span>
                </div>
            </div>
        </Link>
    );
}
