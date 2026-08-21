import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, Mail, Lock, Eye, EyeOff, Mountain } from 'lucide-react';
import { useState, FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import AuthLayout from '@/layouts/auth-layout';

interface ResetPasswordProps {
    token: string;
    email: string;
}

type ResetPasswordForm = {
    token: string;
    email: string;
    password: string;
    password_confirmation: string;
};

export default function ResetPassword({ token, email }: ResetPasswordProps) {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirm, setShowConfirm]   = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm<Required<ResetPasswordForm>>({
        token,
        email,
        password: '',
        password_confirmation: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.store'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    const inputBase =
        'w-full rounded-xl border border-gray-700 bg-gray-900 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all';

    return (
        <AuthLayout title="Buat Password Baru" description="Masukkan password baru untuk akun Anda">
            <Head title="Reset Password" />

            <form onSubmit={submit} className="flex flex-col gap-5">

                {/* Email (readonly) */}
                <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300">Email</label>
                    <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-600 pointer-events-none" />
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            readOnly
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className={`${inputBase} pl-10 pr-4 opacity-60 cursor-not-allowed`}
                        />
                    </div>
                    <InputError message={errors.email} />
                </div>

                {/* Password baru */}
                <div className="space-y-1.5">
                    <label htmlFor="password" className="block text-sm font-semibold text-gray-300">Password Baru</label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            autoFocus
                            autoComplete="new-password"
                            placeholder="Min. 8 karakter"
                            value={data.password}
                            onChange={(e) => setData('password', e.target.value)}
                            className={`${inputBase} pl-10 pr-11`}
                        />
                        <button type="button" onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors" tabIndex={-1}>
                            {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    <InputError message={errors.password} />
                </div>

                {/* Konfirmasi Password */}
                <div className="space-y-1.5">
                    <label htmlFor="password_confirmation" className="block text-sm font-semibold text-gray-300">Konfirmasi Password</label>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="password_confirmation"
                            type={showConfirm ? 'text' : 'password'}
                            autoComplete="new-password"
                            placeholder="Ulangi password baru"
                            value={data.password_confirmation}
                            onChange={(e) => setData('password_confirmation', e.target.value)}
                            className={`${inputBase} pl-10 pr-11`}
                        />
                        <button type="button" onClick={() => setShowConfirm(!showConfirm)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors" tabIndex={-1}>
                            {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                    </div>
                    <InputError message={errors.password_confirmation} />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="mt-1 w-full flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold py-3 text-sm transition-all shadow-lg shadow-orange-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {processing ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Mountain className="h-4 w-4" />}
                    {processing ? 'Menyimpan...' : 'Simpan Password Baru'}
                </button>
            </form>
        </AuthLayout>
    );
}
