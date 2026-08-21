import { Link, usePage } from '@inertiajs/react';
import { ShoppingCart, Menu, X, User, Search, Heart, Mountain } from 'lucide-react';
import { useState, useEffect } from 'react';
import { PageProps } from '@/types';

export default function Navbar() {
    const { auth } = usePage<PageProps>().props;
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '/' },
        { name: 'Shop', href: '/shop' },
    ];

    return (
        <nav
            className={`fixed w-full z-50 transition-all duration-300 ${
                isScrolled
                    ? 'bg-gray-950/95 backdrop-blur-md shadow-lg shadow-orange-500/10 py-2 border-b border-orange-500/20'
                    : 'bg-gray-950 py-3'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link href="/" className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-500/30">
                                <Mountain className="text-white h-5 w-5" />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="font-black text-lg text-white tracking-tight">AKSARA</span>
                                <span className="font-bold text-xs text-orange-500 tracking-[0.2em] uppercase">Adventure</span>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-gray-300 hover:text-orange-400 font-medium transition-colors relative group"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all duration-300 group-hover:w-full rounded-full" />
                            </Link>
                        ))}
                    </div>

                    {/* Icons and Auth */}
                    <div className="hidden md:flex items-center space-x-5">
                        <button className="text-gray-400 hover:text-orange-400 transition-colors">
                            <Search className="h-4 w-4" />
                        </button>
                        <Link href="/buyer/wishlist" className="relative text-gray-400 hover:text-orange-400 transition-colors">
                            <Heart className="h-4 w-4" />
                        </Link>
                        
                        <Link href="/buyer/cart" className="relative text-gray-400 hover:text-orange-400 transition-colors">
                            <ShoppingCart className="h-4 w-4" />
                        </Link>

                        <div className="h-6 w-px bg-gray-700"></div>

                        {auth.user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                    className="flex items-center space-x-2 text-gray-300 hover:text-orange-400 transition-colors focus:outline-none"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center border border-orange-500/30">
                                        <User className="h-4 w-4 text-orange-400" />
                                    </div>
                                    <span className="font-medium text-sm hidden lg:block">{auth.user.name}</span>
                                </button>
                                
                                {isUserMenuOpen && (
                                    <div className="absolute right-0 mt-2 w-48 bg-gray-900 rounded-xl shadow-xl shadow-black/40 py-2 border border-gray-800 ring-1 ring-orange-500/20">
                                        <Link
                                            href={auth.roles?.includes('penjual') ? '/seller/dashboard' : '/dashboard'}
                                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-orange-400"
                                        >
                                            Dashboard
                                        </Link>
                                        <Link
                                            href="/profile"
                                            className="block px-4 py-2 text-sm text-gray-300 hover:bg-gray-800 hover:text-orange-400"
                                        >
                                            Profile
                                        </Link>
                                        <Link
                                            href="/logout"
                                            method="post"
                                            as="button"
                                            className="block w-full text-left px-4 py-2 text-sm text-red-400 hover:bg-red-950/50"
                                        >
                                            Log Out
                                        </Link>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link
                                    href="/login"
                                    className="text-gray-300 hover:text-orange-400 font-medium text-sm transition-colors"
                                >
                                    Masuk
                                </Link>
                                <Link
                                    href="/register"
                                    className="bg-orange-500 hover:bg-orange-400 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50"
                                >
                                    Daftar
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center space-x-4">
                        <Link href="/buyer/cart" className="relative text-gray-400 hover:text-orange-400 transition-colors">
                            <ShoppingCart className="h-5 w-5" />
                        </Link>
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="text-gray-400 hover:text-orange-400 focus:outline-none"
                        >
                            {isMobileMenuOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden bg-gray-950 border-t border-gray-800">
                    <div className="px-4 pt-2 pb-6 space-y-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-3 rounded-md text-base font-medium text-gray-300 hover:text-orange-400 hover:bg-gray-900 transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                        
                        <div className="border-t border-gray-800 my-4 pt-4">
                            {auth.user ? (
                                <div className="space-y-1">
                                    <div className="px-3 py-2 flex items-center space-x-3 mb-2">
                                        <div className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center border border-orange-500/30">
                                            <User className="h-5 w-5 text-orange-400" />
                                        </div>
                                        <div>
                                            <div className="text-base font-medium text-white">{auth.user.name}</div>
                                            <div className="text-sm font-medium text-gray-500">{auth.user.email}</div>
                                        </div>
                                    </div>
                                    <Link
                                        href={auth.roles?.includes('penjual') ? '/seller/dashboard' : '/dashboard'}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-orange-400 hover:bg-gray-900"
                                    >
                                        Dashboard
                                    </Link>
                                    <Link
                                        href="/profile"
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-orange-400 hover:bg-gray-900"
                                    >
                                        Profile
                                    </Link>
                                    <Link
                                        href="/logout"
                                        method="post"
                                        as="button"
                                        className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-red-950/50"
                                    >
                                        Log Out
                                    </Link>
                                </div>
                            ) : (
                                <div className="grid grid-cols-2 gap-4 px-3">
                                    <Link
                                        href="/login"
                                        className="flex items-center justify-center px-4 py-2 border border-gray-700 rounded-lg shadow-sm text-base font-medium text-gray-300 bg-gray-900 hover:bg-gray-800"
                                    >
                                        Masuk
                                    </Link>
                                    <Link
                                        href="/register"
                                        className="flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-base font-bold text-white bg-orange-500 hover:bg-orange-400"
                                    >
                                        Daftar
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
}
