import React, { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';
import EcommerceLayout from '@/layouts/ecommerce-layout';
import ProductCard from '@/components/ecommerce/product-card';
import CategoryCard from '@/components/ecommerce/category-card';
import { Zap, Truck, ShieldCheck, RefreshCcw, Headphones, Mountain, Tent, Backpack, Map, Wind, Star } from 'lucide-react';
import { formatRupiah } from '@/lib/utils';

interface Image {
    id: number;
    image_path: string;
    is_primary: boolean;
}

interface Category {
    id: number;
    name: string;
    slug: string;
    image: string;
    products_count?: number;
}

interface Product {
    id: number;
    name: string;
    slug: string;
    price: number;
    discount_price: number | null;
    images: Image[];
    category: Category;
    reviews_avg_rating?: number;
    reviews_count?: number;
}

interface Props {
    categories: Category[];
    newArrivals: Product[];
    bestSellers: Product[];
    flashSales: Product[];
}

// Intersection Observer Fade-In Component
const FadeInSection = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) => {
    const [isVisible, setVisible] = useState(false);
    const domRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) setVisible(true);
            });
        });
        const currentRef = domRef.current;
        if (currentRef) observer.observe(currentRef);
        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'} ${className}`}
            style={{ transitionDelay: `${delay}ms` }}
        >
            {children}
        </div>
    );
};

// Auto Scrolling Carousel Component
const AutoScrollCarousel = ({ products }: { products: Product[] }) => {
    if (!products || products.length === 0) return null;
    const items = [...products, ...products, ...products, ...products].slice(0, Math.max(12, products.length * 2));
    
    return (
        <div className="relative overflow-hidden group py-4">
            <div className="flex w-max animate-auto-scroll hover:[animation-play-state:paused] space-x-6 px-4">
                {items.map((product, idx) => (
                    <div key={`${product.id}-${idx}`} className="w-64 sm:w-72 shrink-0 transition-transform duration-300 hover:-translate-y-2">
                        <ProductCard product={product} />
                    </div>
                ))}
            </div>
            {/* Gradient faded edges */}
            <div className="absolute top-0 bottom-0 left-0 w-12 md:w-24 bg-gradient-to-r from-gray-950 to-transparent z-10 pointer-events-none"></div>
            <div className="absolute top-0 bottom-0 right-0 w-12 md:w-24 bg-gradient-to-l from-gray-950 to-transparent z-10 pointer-events-none"></div>
        </div>
    );
};

export default function Home({ categories = [], newArrivals = [], bestSellers = [], flashSales = [] }: Props) {
    // Hero Slides - Hiking themed
    const heroSlides = [
        { 
            text: "Taklukkan Setiap Puncak", 
            desc: "Perlengkapan hiking premium untuk menemani setiap langkah petualanganmu di alam liar.", 
            img: "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80",
            tag: "Koleksi Terbaru"
        },
        { 
            text: "Jelajahi Alam Bebas", 
            desc: "Dari tenda ultralight hingga sepatu gunung terbaik — semua tersedia di Aksara Adventure.", 
            img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80",
            tag: "Gear Terpilih"
        },
        { 
            text: "Petualangan Dimulai Di Sini", 
            desc: "Dipercaya oleh ribuan pendaki Indonesia. Kualitas terjamin, harga terjangkau.", 
            img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&q=80",
            tag: "Terpercaya"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

    // Slide interval
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide(prev => (prev + 1) % heroSlides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    // Countdown interval
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                let { hours, minutes, seconds } = prev;
                if (hours === 0 && minutes === 0 && seconds === 0) return prev;
                if (seconds > 0) {
                    seconds--;
                } else {
                    seconds = 59;
                    if (minutes > 0) {
                        minutes--;
                    } else {
                        minutes = 59;
                        hours--;
                    }
                }
                return { hours, minutes, seconds };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <EcommerceLayout title="Aksara Adventure - Perlengkapan Hiking & Outdoor">
            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                }
                @keyframes float {
                    0%, 100% { transform: translateY(0) scale(1); }
                    50% { transform: translateY(-20px) scale(1.05); }
                }
                .animate-float {
                    animation: float 8s ease-in-out infinite;
                }
                @keyframes auto-scroll {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-auto-scroll {
                    animation: auto-scroll 40s linear infinite;
                }
                .glass-card-dark {
                    background: rgba(17, 17, 27, 0.85);
                    backdrop-filter: blur(16px);
                    border: 1px solid rgba(249, 115, 22, 0.15);
                    box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.4);
                }
            `}</style>

            {/* Pull content up behind the fixed navbar for full-bleed hero */}
            <div className="-mt-16">

            {/* Marquee Ticker */}
            <div className="bg-orange-500 text-white py-2.5 overflow-hidden whitespace-nowrap flex items-center relative z-20 pt-16">
                <div className="animate-marquee flex space-x-12 min-w-full">
                    {[...Array(2)].map((_, i) => (
                        <div key={i} className="flex space-x-12 shrink-0">
                            <span className="flex items-center text-sm font-bold tracking-widest"><Truck className="w-4 h-4 mr-2" /> GRATIS ONGKIR DI ATAS {formatRupiah(500000)}</span>
                            <span className="flex items-center text-sm font-bold tracking-widest"><Zap className="w-4 h-4 mr-2" /> FLASH SALE SEGERA BERAKHIR</span>
                            <span className="flex items-center text-sm font-bold tracking-widest"><Mountain className="w-4 h-4 mr-2" /> KOLEKSI GEAR BARU TELAH TIBA</span>
                            <span className="flex items-center text-sm font-bold tracking-widest"><Star className="w-4 h-4 mr-2" /> KUALITAS PREMIUM TERJAMIN</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Hero Section */}
            <section className="relative bg-gray-950 text-white overflow-hidden min-h-[85vh] flex items-center justify-center">
                {/* Floating Orbs - Orange themed */}
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-float"></div>
                <div className="absolute top-1/3 right-1/4 w-[30rem] h-[30rem] bg-orange-800 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
                <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-amber-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-15 animate-float" style={{ animationDelay: '4s' }}></div>

                {/* Slides Backgrounds */}
                <div className="absolute inset-0 z-0">
                    {heroSlides.map((slide, index) => (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-opacity duration-1500 ease-in-out ${index === currentSlide ? 'opacity-35' : 'opacity-0'}`}
                        >
                            <img src={slide.img} alt="Hero background" className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-b from-gray-950/80 via-gray-950/40 to-gray-950/90"></div>
                        </div>
                    ))}
                </div>

                {/* Slides Content */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center pb-40">
                    {heroSlides.map((slide, index) => (
                        <div 
                            key={index} 
                            className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-1000 transform ${index === currentSlide ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-95 pointer-events-none'}`}
                        >
                            <span className="inline-block py-1.5 px-4 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-300 text-sm font-bold tracking-widest uppercase mb-6 backdrop-blur-sm">
                                {slide.tag}
                            </span>
                            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-200 via-white to-orange-100 drop-shadow-2xl">
                                {slide.text}
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl font-light leading-relaxed">
                                {slide.desc}
                            </p>
                            <Link href="/shop" className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-orange-500 rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(249,115,22,0.5)] hover:bg-orange-400">
                                <span className="relative text-lg">Belanja Sekarang</span>
                                <svg className="relative w-5 h-5 ml-2 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                            </Link>
                        </div>
                    ))}
                    {/* Placeholder for layout height */}
                    <div className="opacity-0 pointer-events-none">
                        <span className="inline-block py-1.5 px-4 mb-6">Tag</span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold mb-6">Taklukkan Setiap Puncak</h1>
                        <p className="text-xl md:text-2xl mb-10">Perlengkapan hiking premium untuk petualanganmu.</p>
                        <Link href="#" className="px-8 py-4 text-lg">Belanja Sekarang</Link>
                    </div>
                </div>

                {/* Slide Dots */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                    {heroSlides.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrentSlide(i)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-orange-500' : 'w-2 bg-gray-600 hover:bg-gray-400'}`}
                        />
                    ))}
                </div>
            </section>

            {/* Features Row - Glassmorphism dark */}
            <section className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 mb-16">
                <div className="glass-card-dark rounded-3xl p-8 sm:p-12">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { icon: <Truck className="w-10 h-10 text-orange-500" />, title: 'Gratis Ongkir', desc: `Di atas ${formatRupiah(500000)}` },
                            { icon: <ShieldCheck className="w-10 h-10 text-orange-500" />, title: 'Pembayaran Aman', desc: '100% terenkripsi & terlindungi' },
                            { icon: <RefreshCcw className="w-10 h-10 text-orange-500" />, title: 'Retur Mudah', desc: 'Kebijakan 30 hari tanpa repot' },
                            { icon: <Headphones className="w-10 h-10 text-orange-500" />, title: 'Support 24/7', desc: 'Tim profesional siap membantu' }
                        ].map((feature, i) => (
                            <div key={i} className="group cursor-pointer">
                                <div className="mb-4 transform transition-all duration-300 group-hover:scale-125 group-hover:rotate-6 inline-block drop-shadow-md">
                                    {feature.icon}
                                </div>
                                <h3 className="font-bold text-white mb-1 text-lg">{feature.title}</h3>
                                <p className="text-sm text-gray-400 font-medium">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            </div>{/* end -mt-16 wrapper */}

            {/* Shop by Categories */}
            <section className="py-20 bg-gray-950 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-orange-950/20 to-gray-950 z-0 pointer-events-none"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <FadeInSection>
                        <div className="text-center mb-12">
                            <span className="text-orange-500 font-bold tracking-widest uppercase text-sm mb-3 block">Temukan Gear Anda</span>
                            <h2 className="text-4xl font-extrabold text-white tracking-tight">Kategori Produk</h2>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-8">
                            {categories.length > 0 ? categories.map((category) => (
                                <div key={category.id} className="transform transition duration-500 hover:-translate-y-3 hover:shadow-2xl hover:shadow-orange-500/20 rounded-2xl group">
                                    <div className="relative overflow-hidden rounded-2xl border border-gray-800 group-hover:border-orange-500/50 transition-colors duration-300">
                                        <CategoryCard category={category} />
                                    </div>
                                </div>
                            )) : (
                                <p className="col-span-4 text-center text-gray-500">Belum ada kategori.</p>
                            )}
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* Flash Sale Banner with Countdown */}
            <section className="relative bg-gray-900 text-white py-24 overflow-hidden border-t border-gray-800">
                {/* Background */}
                <div className="absolute inset-0 bg-fixed bg-center bg-cover opacity-10 transform scale-105" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1569880153113-76175e74aa47?auto=format&fit=crop&q=80')" }}></div>
                <div className="absolute inset-0 bg-gradient-to-r from-gray-950/98 via-gray-900/95 to-gray-950/98"></div>
                {/* Orange glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-500/10 rounded-full blur-[100px] pointer-events-none"></div>
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeInSection>
                        <div className="flex flex-col lg:flex-row items-center justify-between">
                            <div className="mb-12 lg:mb-0 text-center lg:text-left z-10 lg:w-1/2">
                                <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-500/15 border border-orange-500/30 backdrop-blur-sm mb-6">
                                    <Zap className="text-orange-400 w-4 h-4 mr-2 animate-pulse" />
                                    <span className="text-sm font-bold tracking-widest uppercase text-orange-300">Penawaran Terbatas</span>
                                </div>
                                <h2 className="text-5xl lg:text-7xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-orange-200 to-white">
                                    Flash Sale
                                </h2>
                                <p className="text-xl text-gray-300 max-w-xl leading-relaxed mx-auto lg:mx-0">
                                    Dapatkan perlengkapan hiking favoritmu dengan harga yang tidak akan kamu temukan di tempat lain. Stok terbatas!
                                </p>
                            </div>
                            
                            {/* Timer */}
                            <div className="flex gap-3 sm:gap-6 z-10">
                                {Object.entries(timeLeft).map(([unit, value]) => (
                                    <div key={unit} className="flex flex-col items-center">
                                        <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-2xl bg-gray-950/80 backdrop-blur-md border border-orange-500/30 flex items-center justify-center shadow-[0_0_30px_rgba(249,115,22,0.2)] mb-3 relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-gradient-to-b from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                                            <span className="text-4xl sm:text-5xl font-black text-white">{value.toString().padStart(2, '0')}</span>
                                        </div>
                                        <span className="text-xs sm:text-sm font-bold text-orange-400 uppercase tracking-widest">{unit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        
                        {/* Flash Sale Products */}
                        {flashSales.length > 0 && (
                            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                                {flashSales.slice(0, 4).map(product => (
                                    <div key={product.id} className="transform transition duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(249,115,22,0.2)] rounded-xl relative group">
                                        <div className="absolute top-4 left-4 z-20">
                                            <span className="bg-orange-500 text-white px-3 py-1 text-xs font-bold rounded-full shadow-lg shadow-orange-500/30 animate-pulse">
                                                SALE {product.discount_price ? Math.round(((product.price - product.discount_price) / product.price) * 100) : 20}%
                                            </span>
                                        </div>
                                        <ProductCard product={product} />
                                    </div>
                                ))}
                            </div>
                        )}
                    </FadeInSection>
                </div>
            </section>

            {/* Auto Scrolling New Arrivals */}
            <section className="py-24 bg-gray-950 overflow-hidden relative border-t border-gray-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
                    <FadeInSection>
                        <div className="flex items-end justify-between">
                            <div>
                                <span className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-2 block">Baru Tiba</span>
                                <h2 className="text-4xl font-extrabold text-white tracking-tight">Produk Terbaru</h2>
                            </div>
                            <Link href="/shop" className="hidden sm:inline-flex items-center text-sm font-bold text-orange-500 hover:text-orange-400 transition group">
                                Lihat Koleksi 
                                <span className="transform transition group-hover:translate-x-1 ml-1">&rarr;</span>
                            </Link>
                        </div>
                    </FadeInSection>
                </div>
                
                <FadeInSection delay={200}>
                    {newArrivals.length > 0 ? (
                        <AutoScrollCarousel products={newArrivals} />
                    ) : (
                        <p className="text-center text-gray-500">Belum ada produk terbaru.</p>
                    )}
                </FadeInSection>
            </section>

            {/* Best Sellers */}
            <section className="py-24 bg-gray-900 border-t border-gray-800 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <FadeInSection>
                        <div className="flex items-end justify-between mb-12">
                            <div>
                                <span className="text-orange-400 font-bold tracking-wider uppercase text-sm mb-2 block">Paling Diminati</span>
                                <h2 className="text-4xl font-extrabold text-white tracking-tight">Terlaris</h2>
                            </div>
                            <Link href="/shop" className="hidden sm:inline-flex items-center text-sm font-bold text-orange-500 hover:text-orange-400 transition group">
                                Lihat Koleksi
                                <span className="transform transition group-hover:translate-x-1 ml-1">&rarr;</span>
                            </Link>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {bestSellers.length > 0 ? bestSellers.map((product, idx) => (
                                <div key={product.id} className="group relative">
                                    {idx === 0 && (
                                        <div className="absolute -top-3 -right-3 z-20 bg-orange-500 text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-xs shadow-lg shadow-orange-500/40 transform rotate-12 group-hover:scale-110 transition">
                                            #1
                                        </div>
                                    )}
                                    <ProductCard product={product} />
                                </div>
                            )) : (
                                <p className="col-span-4 text-center text-gray-500">Belum ada produk terlaris.</p>
                            )}
                        </div>
                    </FadeInSection>
                </div>
            </section>

            {/* Adventure CTA Banner */}
            <section className="py-20 bg-orange-500 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
                    <Mountain className="w-16 h-16 text-white mx-auto mb-6 opacity-90" />
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Siap Untuk Petualangan?</h2>
                    <p className="text-orange-100 text-lg mb-8 max-w-xl mx-auto">Bergabung dengan ribuan pendaki yang telah mempercayai Aksara Adventure sebagai partner petualangan mereka.</p>
                    <Link
                        href="/shop"
                        className="inline-flex items-center gap-2 bg-gray-950 text-white font-bold px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 shadow-2xl hover:shadow-gray-900/50 hover:scale-105"
                    >
                        Mulai Belanja
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                    </Link>
                </div>
            </section>
        </EcommerceLayout>
    );
}
