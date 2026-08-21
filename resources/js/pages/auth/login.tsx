import { Head, router, usePage } from '@inertiajs/react';
import { LoaderCircle, Mail, Lock, Eye, EyeOff, Mountain } from 'lucide-react';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import InputError from '@/components/input-error';
import TextLink from '@/components/text-link';
import { Checkbox } from '@/components/ui/checkbox';
import AuthLayout from '@/layouts/auth-layout';

const loginSchema = z.object({
    email: z.string().min(1, 'Email tidak boleh kosong').email('Format email tidak valid'),
    password: z.string().min(1, 'Password tidak boleh kosong'),
    remember: z.boolean().default(false),
});

type LoginSchema = z.infer<typeof loginSchema>;

interface LoginProps {
    status?: string;
    canResetPassword: boolean;
}

export default function Login({ status, canResetPassword }: LoginProps) {
    const { errors: serverErrors } = usePage().props as unknown as { errors: Record<string, string> };
    const [showPassword, setShowPassword] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<z.input<typeof loginSchema>>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '', remember: false },
    });

    const onSubmit = (data: any) => {
        router.post(route('login'), data, {
            onFinish: () => setValue('password', ''),
        });
    };

    return (
        <AuthLayout title="Selamat Datang Kembali" description="Masuk ke akun Aksara Adventure Anda">
            <Head title="Masuk" />

            {status && (
                <div className="mb-5 flex items-center gap-2 rounded-xl bg-green-500/10 border border-green-500/30 px-4 py-3 text-sm font-medium text-green-400">
                    {status}
                </div>
            )}

            <form className="flex flex-col gap-5" onSubmit={handleSubmit(onSubmit)}>

                {/* Email */}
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
                            tabIndex={1}
                            autoComplete="email"
                            placeholder="email@example.com"
                            {...register('email')}
                            className="w-full rounded-xl border border-gray-700 bg-gray-900 pl-10 pr-4 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                        />
                    </div>
                    <InputError message={errors.email?.message || serverErrors?.email} />
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                        <label htmlFor="password" className="block text-sm font-semibold text-gray-300">
                            Password
                        </label>
                        {canResetPassword && (
                            <TextLink
                                href={route('password.request')}
                                tabIndex={5}
                                className="text-xs text-orange-400 hover:text-orange-300 transition-colors"
                            >
                                Lupa password?
                            </TextLink>
                        )}
                    </div>
                    <div className="relative">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
                        <input
                            id="password"
                            type={showPassword ? 'text' : 'password'}
                            tabIndex={2}
                            autoComplete="current-password"
                            placeholder="••••••••"
                            {...register('password')}
                            className="w-full rounded-xl border border-gray-700 bg-gray-900 pl-10 pr-11 py-3 text-sm text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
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
                    <InputError message={errors.password?.message || serverErrors?.password} />
                </div>

                {/* Remember me */}
                <div className="flex items-center space-x-2.5">
                    <Controller
                        name="remember"
                        control={control}
                        render={({ field }) => (
                            <Checkbox
                                id="remember"
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                tabIndex={3}
                                className="border-gray-600 data-[state=checked]:bg-orange-500 data-[state=checked]:border-orange-500"
                            />
                        )}
                    />
                    <label htmlFor="remember" className="text-sm text-gray-400 cursor-pointer select-none">
                        Ingat saya
                    </label>
                </div>

                {/* Submit */}
                <button
                    type="submit"
                    tabIndex={4}
                    disabled={isSubmitting}
                    className="mt-2 w-full flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-400 active:bg-orange-600 text-white font-bold py-3 text-sm transition-all shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                    {isSubmitting ? (
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                    ) : (
                        <Mountain className="h-4 w-4" />
                    )}
                    {isSubmitting ? 'Sedang masuk...' : 'Masuk Sekarang'}
                </button>

                {/* Divider */}
                <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-gray-800" />
                    <span className="text-xs text-gray-600">atau</span>
                    <div className="flex-1 h-px bg-gray-800" />
                </div>

                {/* Register link */}
                <p className="text-center text-sm text-gray-500">
                    Belum punya akun?{' '}
                    <TextLink
                        href={route('register')}
                        tabIndex={6}
                        className="font-bold text-orange-400 hover:text-orange-300 transition-colors"
                    >
                        Daftar gratis
                    </TextLink>
                </p>
            </form>
        </AuthLayout>
    );
}
