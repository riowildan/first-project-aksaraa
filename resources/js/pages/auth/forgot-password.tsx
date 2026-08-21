import { Head, useForm } from '@inertiajs/react';
import { LoaderCircle, Mail, ArrowLeft, Mountain } from 'lucide-react';
import { FormEventHandler } from 'react';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import AuthLayout from '@/layouts/auth-layout';

export default function ForgotPassword({ status }: { status?: string }) {
    const { data, setData, post, processing, errors } = useForm<Required<{ email: string }>>({
        email: '',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <AuthLayout title="Lupa Password?" description="Masukkan email Anda untuk menerima link reset password">
            <Head title="Lupa Password" />

            {status && (
                <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/30 px-4 py-3 text-sm font-medium text-green-400">
                    {status}
                </div>
            )}

            <form onSubmit={submit} className="flex flex-col gap-5">
                <div className="space-y-1.5">
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-300">
                        Alamat Email
                    </label>
                    <div className="relative">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="email"
                            type="email"
                            autoFocus
                            autoComplete="off"
                            placeholder="email@example.com"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            className="w-full rounded-xl border border-gray-700 bg-gray-900 pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                        />
                    </div>
                    <InputError message={errors.email} />
                </div>

                <button
                    type="submit"
                    disabled={processing}
                    className="w-full flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold py-3 text-sm transition-all shadow-lg shadow-orange-500/30 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {processing ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                        <Mountain className="h-4 w-4" />
                    )}
                    {processing ? 'Mengirim...' : 'Kirim Link Reset Password'}
                </button>

                <p className="text-center text-sm text-gray-500">
                    <TextLink
                        href={route('login')}
                        className="inline-flex items-center gap-1 font-bold text-orange-400 hover:text-orange-300 transition-colors"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        Kembali ke halaman masuk
                    </TextLink>
                </p>
            </form>
        </AuthLayout>
    );
}
