import { Link } from '@inertiajs/react';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, ArrowRight, Mountain, MapPin } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-gray-950 text-white relative overflow-hidden">
            {/* Top orange accent line */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600"></div>
            {/* Decorative blobs */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-500/30">
                                <Mountain className="text-white h-6 w-6" />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="font-black text-xl text-white tracking-tight">AKSARA</span>
                                <span className="font-bold text-xs text-orange-500 tracking-[0.2em] uppercase">Adventure</span>
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Destinasi utama perlengkapan hiking & outdoor. Kami menyediakan alat terbaik untuk menemani setiap penjelajahan alam Anda dengan aman dan nyaman.
                        </p>
                        <div className="flex space-x-3">
                            {[
                                { icon: Facebook, href: '#' },
                                { icon: Twitter, href: '#' },
                                { icon: Instagram, href: '#' },
                                { icon: Youtube, href: '#' },
                            ].map((social, idx) => (
                                <a
                                    key={idx}
                                    href={social.href}
                                    className="w-9 h-9 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-500/30"
                                >
                                    <social.icon className="h-4 w-4" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white relative inline-block">
                            Menu Utama
                            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-orange-500 rounded-full"></span>
                        </h3>
                        <ul className="space-y-4">
                            {['Beranda', 'Produk', 'Kategori', 'Flash Sale', 'Tentang Kami', 'Kontak'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                                        <span className="w-0 h-0.5 bg-orange-500 mr-0 transition-all duration-300 group-hover:w-2 group-hover:mr-2"></span>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white relative inline-block">
                            Layanan Pelanggan
                            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-orange-600 rounded-full"></span>
                        </h3>
                        <ul className="space-y-4">
                            {['Akun Saya', 'Riwayat Pesanan', 'Lacak Pesanan', 'FAQ', 'Info Pengiriman', 'Pengembalian'].map((link) => (
                                <li key={link}>
                                    <Link href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-300 flex items-center group">
                                        <span className="w-0 h-0.5 bg-orange-600 mr-0 transition-all duration-300 group-hover:w-2 group-hover:mr-2"></span>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h3 className="text-lg font-semibold mb-6 text-white relative inline-block">
                            Tetap Terhubung
                            <span className="absolute -bottom-2 left-0 w-1/2 h-0.5 bg-orange-400 rounded-full"></span>
                        </h3>
                        <p className="text-gray-400 text-sm mb-4">
                            Daftar newsletter kami dan dapatkan diskon 10% untuk pembelian pertama Anda.
                        </p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
                                <input
                                    type="email"
                                    placeholder="Alamat email Anda"
                                    className="w-full bg-gray-900 border border-gray-700 text-white rounded-xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all placeholder-gray-600"
                                />
                            </div>
                            <button
                                type="submit"
                                className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-bold py-3 rounded-xl transition-all duration-300 flex items-center justify-center group shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40"
                            >
                                Berlangganan
                                <ArrowRight className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                            </button>
                        </form>

                        {/* Contact Info */}
                        <div className="mt-6 space-y-2 text-sm text-gray-500">
                            <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-orange-500" />
                                <span>+62 812-3456-7890</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <MapPin className="h-4 w-4 text-orange-500" />
                                <span>Bandung, Jawa Barat, Indonesia</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <p className="text-gray-600 text-sm">
                        &copy; {new Date().getFullYear()} <span className="text-orange-500 font-semibold">Aksara Adventure</span>. Hak cipta dilindungi.
                    </p>
                    <div className="flex space-x-6 text-sm text-gray-600">
                        <Link href="#" className="hover:text-orange-400 transition-colors">Kebijakan Privasi</Link>
                        <Link href="#" className="hover:text-orange-400 transition-colors">Syarat & Ketentuan</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
