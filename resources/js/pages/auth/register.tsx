import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, ShoppingBag, Store, User, Mail, Phone, Lock, Eye, EyeOff, Mountain, Building2 } from 'lucide-react';
import { useState, FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import AuthLayout from '@/layouts/auth-layout';

type RegisterForm = {
    role: 'pembeli' | 'penjual';
    name: string;
    store_name: string;
    email: string;
    phone: string;
    password: string;
    password_confirmation: string;
};

export default function Register() {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm]   = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<Required<RegisterForm>>({
        role: 'pembeli',
        name: '',
        store_name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    /* shared input style */
    const inputBase =
        'w-full rounded-xl border border-gray-700 bg-gray-900 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all';

    return (
        <AuthLayout title="Buat Akun Baru" description="Bergabung dengan komunitas pendaki Aksara Adventure">
            <Head title="Daftar" />

            <form className="flex flex-col gap-5" onSubmit={submit}>

                {/* ── Role Selector ──────────────────────────────── */}
                <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-300">Saya ingin...</label>
                    <div className="grid grid-cols-2 gap-3">
                        {/* Pembeli */}
                        <button
                            type="button"
                            onClick={() => setData('role', 'pembeli')}
                            className={`flex flex-col items-center justify-center gap-2.5 rounded-xl border-2 p-4 transition-all ${
                                data.role === 'pembeli'
                                    ? 'border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/10'
                                    : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                            }`}
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                data.role === 'pembeli' ? 'bg-orange-500/20' : 'bg-gray-800'
                            }`}>
                                <ShoppingBag className={`h-5 w-5 ${data.role === 'pembeli' ? 'text-orange-400' : 'text-gray-500'}`} />
                            </div>
                            <div className="text-center">
                                <div className={`font-bold text-sm ${data.role === 'pembeli' ? 'text-white' : 'text-gray-400'}`}>
                                    Pembeli
                                </div>
                                <div className="text-xs text-gray-600 mt-0.5">Saya ingin berbelanja</div>
                            </div>
                        </button>

                        {/* Penjual */}
                        <button
                            type="button"
                            onClick={() => setData('role', 'penjual')}
                            className={`flex flex-col items-center justify-center gap-2.5 rounded-xl border-2 p-4 transition-all ${
                                data.role === 'penjual'
                                    ? 'border-orange-500 bg-orange-500/10 shadow-lg shadow-orange-500/10'
                                    : 'border-gray-700 bg-gray-900 hover:border-gray-600'
                            }`}
                        >
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                                data.role === 'penjual' ? 'bg-orange-500/20' : 'bg-gray-800'
                            }`}>
                                <Store className={`h-5 w-5 ${data.role === 'penjual' ? 'text-orange-400' : 'text-gray-500'}`} />
                            </div>
                            <div className="text-center">
                                <div className={`font-bold text-sm ${data.role === 'penjual' ? 'text-white' : 'text-gray-400'}`}>
                                    Penjual
                                </div>
                                <div className="text-xs text-gray-600 mt-0.5">Saya ingin berjualan</div>
                            </div>
                        </button>
                    </div>
                    <InputError message={errors.role} />
                </div>

                {/* ── Nama Lengkap ──────────────────────────────── */}
                <div className="space-y-1.5">
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-300">
                        Nama Lengkap
                    </label>
                    <div className="relative">
                        <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="name"
                            type="text"
                            required
                            autoFocus
                            tabIndex={1}
                            autoComplete="name"
                            placeholder="Masukkan nama lengkap"
                            value={data.name}
                            onChange={(e) => setData('name', e.target.value)}
                            disabled={processing}
                            className={`${inputBase} pl-10 pr-4`}
                        />
                    </div>
                    <InputError message={errors.name} />
                </div>

                {/* ── Nama Toko (penjual only) ───────────────────── */}
                {data.role === 'penjual' && (
                    <div className="space-y-1.5">
                        <label htmlFor="store_name" className="block text-sm font-semibold text-gray-300">
                            Nama Toko
                        </label>
                        <div className="relative">
                            <Building2 className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                            <input
                                id="store_name"
                                type="text"
                                required
                                tabIndex={2}
                                autoComplete="organization"
                                placeholder="Nama toko Anda"
                                value={data.store_name}
                                onChange={(e) => setData('store_name', e.target.value)}
                                disabled={processing}
                                className={`${inputBase} pl-10 pr-4`}
                            />
                        </div>
                        <InputError message={errors.store_name} />
                    </div>
                )}

                {/* ── Email ─────────────────────────────────────── */}
                <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300">
                        Alamat Email
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="email"
                            type="email"
                            required
                            tabIndex={3}
                            autoComplete="email"
                            placeholder="email@example.com"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            disabled={processing}
                            className={`${inputBase} pl-10 pr-4`}
                        />
                    </div>
                    <InputError message={errors.email} />
                </div>

                {/* ── No. HP ────────────────────────────────────── */}
                <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-300">
                        No. HP <span className="text-gray-600 font-normal">(opsional)</span>
                    </label>
                    <div className="relative">
                        <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="phone"
                            type="tel"
                            tabIndex={4}
                            autoComplete="tel"
                            placeholder="+62 812-xxxx-xxxx"
                            value={data.phone}
                            onChange={(e) => setData('phone', e.target.value)}
                            disabled={processing}
                            className={`${inputBase} pl-10 pr-4`}
                        />
                    </div>
                    <InputError message={errors.phone} />
                </div>

                {/* ── Password ──────────────────────────────────── */}
                <div className="space-y-1.5">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-300">
                        Password
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            required
                            tabIndex={5}
                            autoComplete="new-password"
                            placeholder="Min. 8 karakter"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            disabled={processing}
                            className={`${inputBase} pl-10 pr-11`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                            tabIndex={-1}
                        >
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    <InputError message={errors.password} />
                </div>

                {/* ── Konfirmasi Password ───────────────────────── */}
                <div className="space-y-1.5">
                    <label htmlFor="password_confirmation" className="block text-sm font-semibold text-gray-300">
                        Konfirmasi Password
                    </label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="password_confirmation"
                            type={showConfirm ? 'text' : 'password'}
                            required
                            tabIndex={6}
                            autoComplete="new-password"
                            placeholder="Ulangi password"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            disabled={processing}
                            className={`${inputBase} pl-10 pr-11`}
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                            tabIndex={-1}
                        >
                            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    <InputError message={errors.password_confirmation} />
                </div>

                {/* ── Submit ────────────────────────────────────── */}
                <button
                    type="submit"
                    tabIndex={7}
                    disabled={processing}
                    className="mt-1 w-full flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white font-bold py-3 text-sm transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {processing ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                        <Mountain className="h-4 w-4" />
                    )}
                    {processing ? 'Memproses...' : 'Buat Akun Sekarang'}
                </button>

                {/* ── Login link ────────────────────────────────── */}
                <p className="text-center text-sm text-gray-500">
                    Sudah punya akun?{' '}
                    <TextLink
                        href={route('login')}
                        tabIndex={8}
                        className="font-bold text-orange-400 hover:text-orange-300 transition-colors"
                    >
                        Masuk di sini
                    </TextLink>
                </p>
            </form>
        </AuthLayout>
    );
}
