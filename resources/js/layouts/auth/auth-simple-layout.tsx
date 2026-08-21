import { Link } from '@inertiajs/react';
import { useEffect, type PropsWithChildren } from 'react';
import { Mountain, Tent, Compass, Shield } from 'lucide-react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

const features = [
    { icon: Tent,    text: 'Tenda & Shelter Terbaik' },
    { icon: Compass, text: 'Navigasi & Elektronik Andal' },
    { icon: Shield,  text: 'Keselamatan Terjamin' },
];

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    useEffect(() => {
        document.documentElement.classList.remove('dark');
    }, []);

    return (
        <div className="flex h-screen bg-gray-950 overflow-hidden">

            {/* ── LEFT PANEL ──────────────────────────────────────────────── */}
            <div className="hidden lg:flex lg:w-1/2 h-full flex-col justify-between p-12 text-white relative overflow-hidden bg-gray-900">

                {/* Background image overlay */}
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-20"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80')" }}
                />

                {/* Orange gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-950/90 via-orange-950/40 to-gray-950/80" />

                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600" />

                {/* Decorative blobs */}
                <div className="absolute top-20 right-10 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-20 left-10 w-80 h-80 bg-orange-600/10 rounded-full blur-3xl pointer-events-none" />

                {/* Logo */}
                <div className="relative z-10">
                    <Link href={route('home')} className="inline-flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-500/30">
                            <Mountain className="text-white h-6 w-6" />
                        </div>
                        <div className="flex flex-col leading-none">
                            <span className="font-black text-xl text-white tracking-tight">AKSARA</span>
                            <span className="font-bold text-xs text-orange-400 tracking-[0.2em] uppercase">Adventure</span>
                        </div>
                    </Link>
                </div>

                {/* Main copy */}
                <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/15 border border-orange-500/30 text-orange-300 text-xs font-bold tracking-widest uppercase mb-6">
                        <Mountain className="w-3.5 h-3.5" />
                        Gear Terpercaya
                    </div>
                    <h2 className="text-4xl font-black mb-4 leading-tight text-white">
                        Taklukkan Setiap<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-200">
                            Puncak Bersama Kami
                        </span>
                    </h2>
                    <p className="text-base text-gray-400 max-w-md leading-relaxed mb-10">
                        Platform perlengkapan hiking & outdoor terlengkap di Indonesia. Dipercaya oleh ribuan pendaki dari Sabang sampai Merauke.
                    </p>

                    {/* Feature list */}
                    <div className="space-y-3">
                        {features.map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-lg bg-orange-500/15 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                                    <Icon className="w-4 h-4 text-orange-400" />
                                </div>
                                <span className="text-gray-300 text-sm font-medium">{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom quote */}
                <div className="relative z-10 border-t border-gray-800 pt-6">
                    <p className="text-gray-500 text-sm italic">
                        "Perjalanan seribu mil dimulai dengan satu langkah — dan satu gear yang tepat."
                    </p>
                    <p className="text-orange-500 text-xs font-bold mt-1 tracking-widest">— AKSARA ADVENTURE</p>
                </div>
            </div>

            {/* ── RIGHT PANEL – Form ───────────────────────────────────────── */}
            <div className="w-full lg:w-1/2 h-full overflow-y-auto flex flex-col items-center justify-center p-6 md:p-12 bg-gray-950">

                {/* Top accent line (mobile) */}
                <div className="lg:hidden absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-orange-400 to-orange-600" />

                <div className="w-full max-w-md py-8">

                    {/* Mobile Logo */}
                    <div className="lg:hidden flex flex-col items-center mb-8">
                        <Link href={route('home')} className="inline-flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-500/30">
                                <Mountain className="text-white h-6 w-6" />
                            </div>
                            <div className="flex flex-col leading-none">
                                <span className="font-black text-xl text-white tracking-tight">AKSARA</span>
                                <span className="font-bold text-xs text-orange-400 tracking-[0.2em] uppercase">Adventure</span>
                            </div>
                        </Link>
                    </div>

                    {/* Title block */}
                    <div className="space-y-1.5 mb-8">
                        <h1 className="text-2xl font-black text-white tracking-tight">{title}</h1>
                        <p className="text-gray-500 text-sm">{description}</p>
                    </div>

                    {children}
                </div>
            </div>
        </div>
    );
}
