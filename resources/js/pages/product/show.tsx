import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import EcommerceLayout from '@/layouts/ecommerce-layout';
import { Star, ShoppingCart, Heart, Share2, Shield, Truck, RotateCcw, Check, ChevronRight, Minus, Plus, ArrowRight, Mountain } from 'lucide-react';
import ProductCard from '@/components/ecommerce/product-card';

interface User {
    id: number;
    name: string;
    avatar?: string;
}

interface Category {
    id: number;
    name: string;
    slug: string;
}

interface ProductImage {
    id: number;
    image_path: string;
    is_primary: boolean;
}

interface Review {
    id: number;
    rating: number;
    comment: string;
    created_at: string;
    user: User;
}

interface Product {
    id: number;
    name: string;
    slug: string;
    description: string;
    price: number;
    stock: number;
    sku: string;
    category: Category;
    seller: User;
    images: ProductImage[];
    reviews: Review[];
    rating_avg?: number;
    reviews_count?: number;
    discount_price: number | null;
}

interface Props {
    product: Product;
    relatedProducts: Product[];
    isWishlisted?: boolean;
}

export default function Show({ product, relatedProducts, isWishlisted = false }: Props) {
    const primaryImage = product.images?.find(img => img.is_primary) || product.images?.[0];
    const [activeImage, setActiveImage] = useState<string>(primaryImage?.image_path || '/placeholder.png');
    const [quantity, setQuantity] = useState(1);
    const [isHoveringImage, setIsHoveringImage] = useState(false);
    const [isAddedToCart, setIsAddedToCart] = useState(false);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    const handleQuantityChange = (type: 'increase' | 'decrease') => {
        if (type === 'increase' && quantity < product.stock) {
            setQuantity(prev => prev + 1);
        } else if (type === 'decrease' && quantity > 1) {
            setQuantity(prev => prev - 1);
        }
    };

    const handleAddToCart = () => {
        setIsAddedToCart(true);
        setTimeout(() => setIsAddedToCart(false), 2000);
        
        router.post('/buyer/cart', {
            product_id: product.id,
            quantity: quantity
        }, {
            preserveScroll: true
        });
    };

    const avgRating = product.rating_avg || 
        (product.reviews?.length > 0 
            ? product.reviews.reduce((acc, rev) => acc + rev.rating, 0) / product.reviews.length 
            : 0);

    return (
        <EcommerceLayout title={product.name}>
            <Head title={`${product.name} - Aksara Adventure`} />

            {/* Breadcrumbs */}
            <div className="bg-gray-950 py-4 border-b border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <Link href="/" className="hover:text-orange-500 transition-colors">Beranda</Link>
                        <ChevronRight className="h-4 w-4" />
                        <Link href="/shop" className="hover:text-orange-500 transition-colors">Katalog Gear</Link>
                        <ChevronRight className="h-4 w-4" />
                        {product.category && (
                            <>
                                <Link href={`/category/${product.category.slug}`} className="hover:text-orange-500 transition-colors">
                                    {product.category.name}
                                </Link>
                                <ChevronRight className="h-4 w-4" />
                            </>
                        )}
                        <span className="text-gray-300 font-medium truncate max-w-[200px] sm:max-w-md">{product.name}</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Image Gallery - Left Side */}
                    <div className="w-full lg:w-1/2 flex flex-col-reverse md:flex-row gap-4 animate-[fadeIn_0.5s_ease-out]">
                        {/* Thumbnails */}
                        <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-y-auto md:max-h-[600px] pb-2 md:pb-0 scrollbar-hide w-full md:w-24 shrink-0">
                            {product.images?.map((image) => (
                                <button
                                    key={image.id}
                                    onClick={() => setActiveImage(image.image_path)}
                                    className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all duration-300 bg-gray-900 ${
                                        activeImage === image.image_path
                                            ? 'border-orange-500 ring-2 ring-orange-500/20'
                                            : 'border-transparent hover:border-orange-500/50 opacity-60 hover:opacity-100'
                                    }`}
                                >
                                    <img
                                        src={`/storage/${image.image_path}`}
                                        alt={`Thumbnail ${image.id}`}
                                        className="w-full h-full object-cover"
                                        onError={(e) => {
                                            (e.target as HTMLImageElement).src = '/placeholder.png';
                                        }}
                                    />
                                </button>
                            ))}
                        </div>

                        {/* Main Image */}
                        <div 
                            className="relative flex-1 bg-gray-900 rounded-2xl overflow-hidden group aspect-square md:aspect-auto border border-gray-800"
                            onMouseEnter={() => setIsHoveringImage(true)}
                            onMouseLeave={() => setIsHoveringImage(false)}
                        >
                            <img
                                src={activeImage ? `/storage/${activeImage}` : '/placeholder.png'}
                                alt={product.name}
                                className={`w-full h-full object-contain transition-all duration-500 ease-in-out ${
                                    isHoveringImage ? 'scale-110' : 'scale-100'
                                }`}
                                onError={(e) => {
                                    (e.target as HTMLImageElement).src = '/placeholder.png';
                                }}
                            />
                            {/* Tags */}
                            <div className="absolute top-4 left-4 flex flex-col gap-2">
                                {product.stock > 0 && product.stock < 10 && (
                                    <span className="bg-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg border border-orange-500">
                                        Sisa {product.stock} stok!
                                    </span>
                                )}
                            </div>
                            
                            {/* Actions overlay */}
                            <div className="absolute top-4 right-4 flex flex-col gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-4 group-hover:translate-x-0">
                                <Link 
                                    href="/buyer/wishlist/toggle"
                                    method="post"
                                    data={{ product_id: product.id }}
                                    preserveScroll
                                    className={`p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 flex items-center justify-center backdrop-blur-sm
                                        ${isWishlisted 
                                            ? 'bg-red-500/20 text-red-500 border border-red-500/30 hover:bg-red-500/30' 
                                            : 'bg-gray-900/80 text-gray-400 border border-gray-700 hover:text-red-500 hover:bg-gray-800 hover:border-red-500/50'
                                        }`}
                                >
                                    <Heart className="h-5 w-5" fill={isWishlisted ? "currentColor" : "none"} />
                                </Link>
                                <button className="bg-gray-900/80 border border-gray-700 backdrop-blur-sm p-3 rounded-full text-gray-400 hover:text-orange-500 hover:bg-gray-800 hover:border-orange-500/50 shadow-lg transition-all duration-300 hover:scale-110">
                                    <Share2 className="h-5 w-5" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Product Info - Right Side */}
                    <div className="w-full lg:w-1/2 flex flex-col animate-[slideInRight_0.6s_ease-out]">
                        {/* Title & Brand */}
                        <div className="mb-6">
                            {product.category && (
                                <Link 
                                    href={`/category/${product.category.slug}`} 
                                    className="text-orange-500 font-bold text-sm tracking-widest uppercase hover:text-orange-400 mb-2 inline-block"
                                >
                                    {product.category.name}
                                </Link>
                            )}
                            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-4">
                                {product.name}
                            </h1>
                            
                            {/* Ratings */}
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${
                                                i < Math.floor(avgRating)
                                                    ? 'text-orange-400 fill-current'
                                                    : 'text-gray-700'
                                            } transition-all duration-300 hover:scale-110`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm font-bold text-white bg-gray-800 px-2.5 py-1 rounded-md border border-gray-700">
                                    {avgRating.toFixed(1)}
                                </span>
                                <span className="text-sm text-gray-400 underline decoration-dashed underline-offset-4 cursor-pointer hover:text-orange-500 transition-colors">
                                    {product.reviews_count || product.reviews?.length || 0} Ulasan
                                </span>
                            </div>
                        </div>

                        {/* Price & Stock */}
                        <div className="mb-8 p-6 bg-gray-900 border border-gray-800 rounded-2xl shadow-xl relative overflow-hidden">
                            <div className="absolute -right-4 -top-4 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl" />
                            <div className="relative z-10">
                                <div className="flex items-end gap-4 mb-4">
                                    {product.discount_price ? (
                                        <div className="flex flex-col">
                                            <span className="text-lg text-gray-500 line-through decoration-red-500/50 decoration-2 font-medium">
                                                {formatPrice(product.price)}
                                            </span>
                                            <span className="text-4xl font-black text-orange-500">
                                                {formatPrice(product.discount_price)}
                                            </span>
                                        </div>
                                    ) : (
                                        <span className="text-4xl font-black text-white">
                                            {formatPrice(product.price)}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="flex items-center space-x-2">
                                    <div className={`h-3 w-3 rounded-full animate-pulse ${product.stock > 0 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                                    <span className={`text-sm font-bold ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
                                        {product.stock > 0 ? `Tersedia (${product.stock} stok)` : 'Stok Habis'}
                                    </span>
                                    {product.sku && (
                                        <>
                                            <span className="text-gray-700">|</span>
                                            <span className="text-sm text-gray-500 font-mono">SKU: {product.sku}</span>
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-8 prose prose-sm prose-invert max-w-none text-gray-400">
                            <h3 className="text-lg font-bold text-white mb-2 border-b border-gray-800 pb-2">Spesifikasi & Deskripsi</h3>
                            <p className="leading-relaxed whitespace-pre-line">{product.description}</p>
                        </div>

                        {/* Add to Cart Section */}
                        <div className="mb-8 space-y-5">
                            <div className="flex items-center space-x-4">
                                <span className="text-gray-300 font-bold">Kuantitas:</span>
                                <div className="flex items-center border border-gray-700 rounded-full p-1 bg-gray-900 shadow-inner">
                                    <button 
                                        onClick={() => handleQuantityChange('decrease')}
                                        disabled={quantity <= 1}
                                        className="w-10 h-10 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-800 hover:text-white disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                                    >
                                        <Minus className="h-4 w-4" />
                                    </button>
                                    <span className="w-12 text-center font-black text-lg text-white">
                                        {quantity}
                                    </span>
                                    <button 
                                        onClick={() => handleQuantityChange('increase')}
                                        disabled={quantity >= product.stock}
                                        className="w-10 h-10 flex items-center justify-center rounded-full text-gray-400 hover:bg-gray-800 hover:text-white disabled:opacity-50 disabled:hover:bg-transparent transition-colors"
                                    >
                                        <Plus className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex gap-4 pt-2">
                                <button 
                                    onClick={handleAddToCart}
                                    disabled={product.stock === 0}
                                    className={`flex-1 flex items-center justify-center space-x-2 py-4 px-8 rounded-2xl text-white font-black text-lg transition-all duration-300 transform active:scale-95 shadow-xl relative overflow-hidden ${
                                        product.stock === 0 
                                            ? 'bg-gray-800 text-gray-500 cursor-not-allowed border border-gray-700'
                                            : isAddedToCart
                                                ? 'bg-green-600 hover:bg-green-500 shadow-green-500/20'
                                                : 'bg-orange-600 hover:bg-orange-500 shadow-orange-500/20 hover:shadow-orange-500/40 hover:-translate-y-1'
                                    }`}
                                >
                                    {isAddedToCart ? (
                                        <>
                                            <Check className="h-6 w-6 animate-[bounceIn_0.5s_ease-out]" />
                                            <span>Berhasil Ditambahkan!</span>
                                        </>
                                    ) : (
                                        <>
                                            <ShoppingCart className="h-6 w-6" />
                                            <span>Tambah ke Keranjang</span>
                                        </>
                                    )}
                                    {isAddedToCart && (
                                        <div className="absolute inset-0 bg-white/20 animate-[ripple_1s_ease-out] rounded-2xl"></div>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Trust Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-gray-800 pt-8">
                            <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 hover:shadow-lg transition-all duration-300">
                                <div className="bg-orange-500/10 p-3 rounded-full text-orange-500">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <h4 className="font-bold text-white text-sm">Pembayaran Aman</h4>
                                <p className="text-xs text-gray-500">Transaksi dilindungi sistem</p>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 hover:shadow-lg transition-all duration-300">
                                <div className="bg-orange-500/10 p-3 rounded-full text-orange-500">
                                    <Truck className="h-6 w-6" />
                                </div>
                                <h4 className="font-bold text-white text-sm">Pengiriman Cepat</h4>
                                <p className="text-xs text-gray-500">Siap dikirim ke seluruh basecamp</p>
                            </div>
                            <div className="flex flex-col items-center text-center space-y-2 p-4 rounded-xl bg-gray-900 border border-gray-800 hover:border-gray-700 hover:shadow-lg transition-all duration-300">
                                <div className="bg-orange-500/10 p-3 rounded-full text-orange-500">
                                    <Mountain className="h-6 w-6" />
                                </div>
                                <h4 className="font-bold text-white text-sm">Gear Original</h4>
                                <p className="text-xs text-gray-500">100% perlengkapan asli</p>
                            </div>
                        </div>
                        
                        {/* Seller Info */}
                        {product.seller && (
                            <div className="mt-8 bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center justify-between hover:border-gray-700 transition-colors shadow-lg">
                                <div className="flex items-center space-x-4">
                                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white font-black text-2xl shadow-inner border border-orange-400/50">
                                        {product.seller.name.charAt(0)}
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-1">Disediakan Oleh</p>
                                        <h4 className="text-lg font-bold text-white">{product.seller.name}</h4>
                                    </div>
                                </div>
                                <Link href="#" className="px-5 py-2.5 bg-gray-800 text-white hover:bg-gray-700 rounded-xl text-sm font-bold border border-gray-700 hover:border-gray-600 transition-all shadow-sm">
                                    Kunjungi Toko
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Reviews Section */}
                {product.reviews && product.reviews.length > 0 && (
                    <div className="mt-24 border-t border-gray-800 pt-16">
                        <h2 className="text-2xl font-black text-white mb-8 flex items-center">
                            Ulasan Pendaki 
                            <span className="ml-3 bg-orange-500/20 border border-orange-500/30 text-orange-400 text-sm py-1 px-3 rounded-full">
                                {product.reviews.length} Ulasan
                            </span>
                        </h2>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {product.reviews.slice(0, 4).map((review) => (
                                <div key={review.id} className="bg-gray-900 p-6 rounded-2xl border border-gray-800 shadow-sm hover:border-gray-700 transition-colors">
                                    <div className="flex items-start justify-between mb-4">
                                        <div className="flex items-center space-x-3">
                                            <div className="h-10 w-10 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center text-white font-bold">
                                                {review.user?.name?.charAt(0) || 'U'}
                                            </div>
                                            <div>
                                                <h4 className="font-bold text-white">{review.user?.name || 'Pendaki Anonim'}</h4>
                                                <p className="text-xs text-gray-500">
                                                    {new Date(review.created_at).toLocaleDateString('id-ID', { year: 'numeric', month: 'long', day: 'numeric' })}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex text-orange-400">
                                            {[...Array(5)].map((_, i) => (
                                                <Star key={i} className={`h-4 w-4 ${i < review.rating ? 'fill-current' : 'text-gray-700'}`} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-400 italic">"{review.comment}"</p>
                                </div>
                            ))}
                        </div>
                        {product.reviews.length > 4 && (
                            <div className="mt-10 text-center">
                                <button className="px-6 py-3 border-2 border-gray-700 text-white rounded-full font-bold hover:bg-gray-800 hover:border-gray-600 transition-colors duration-300">
                                    Lihat Semua Ulasan
                                </button>
                            </div>
                        )}
                    </div>
                )}

                {/* Related Products */}
                {relatedProducts && relatedProducts.length > 0 && (
                    <div className="mt-24 border-t border-gray-800 pt-16">
                        <div className="flex items-center justify-between mb-8">
                            <h2 className="text-2xl font-black text-white">Gear Pendukung Lainnya</h2>
                            <Link href="/shop" className="text-orange-500 font-bold hover:text-orange-400 flex items-center group">
                                Lihat semua 
                                <ArrowRight className="ml-1 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {relatedProducts.map((item) => (
                                <ProductCard key={item.id} product={item} />
                            ))}
                        </div>
                    </div>
                )}
            </div>
            
            <style dangerouslySetInnerHTML={{__html: `
                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slideInRight {
                    from { opacity: 0; transform: translateX(20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes bounceIn {
                    0% { transform: scale(0.3); opacity: 0; }
                    50% { transform: scale(1.05); opacity: 1; }
                    70% { transform: scale(0.9); }
                    100% { transform: scale(1); }
                }
                @keyframes ripple {
                    0% { transform: scale(0); opacity: 1; }
                    100% { transform: scale(2); opacity: 0; }
                }
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}} />
        </EcommerceLayout>
    );
}
