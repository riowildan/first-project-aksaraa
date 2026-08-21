import React from 'react';
import { type SharedData } from '@/types';
import { Transition } from '@headlessui/react';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mountain, Settings as SettingsIcon } from 'lucide-react';

import DashboardAdmin from '@/layouts/dashboard-admin';
import DeleteUser from '@/components/delete-user';
import HeadingSmall from '@/components/heading-small';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const profileSchema = z.object({
    name: z.string().min(1, "Nama wajib diisi").max(255),
    email: z.string().min(1, "Email wajib diisi").email("Format email tidak valid"),
});

export default function Settings({ mustVerifyEmail, status }: { mustVerifyEmail?: boolean; status?: string }) {
    const { auth, errors: serverErrors } = usePage<SharedData & { errors: any }>().props;

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting, isSubmitSuccessful },
    } = useForm<z.input<typeof profileSchema>>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: auth.user.name,
            email: auth.user.email,
        },
    });

    const onSubmit = (data: any) => {
        router.patch(route('profile.update'), data, {
            preserveScroll: true,
        });
    };

    return (
        <DashboardAdmin>
            <Head title="Pengaturan Toko - Aksara Adventure" />

            <div className="py-6 min-h-screen">
                <div className="mx-auto max-w-[1400px] space-y-8">
                    
                    {/* Header Section */}
                    <div className="flex flex-col items-start gap-4 bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                        
                        <div className="flex items-center gap-4 relative z-10">
                            <div className="p-3 bg-orange-500/20 border border-orange-500/30 text-orange-500 rounded-xl">
                                <SettingsIcon className="h-6 w-6" />
                            </div>
                            <div>
                                <h1 className="text-3xl font-black tracking-tight text-white flex items-center gap-2">
                                    Pengaturan Basecamp <Mountain className="h-6 w-6 text-orange-500" />
                                </h1>
                                <p className="text-gray-400 text-sm mt-1">Kelola profil toko dan preferensi akun penjual Anda.</p>
                            </div>
                        </div>
                    </div>

                    {/* Profile Information Section */}
                    <div className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 p-8">
                        <div className="space-y-6">
                            <div className="border-b border-gray-800 pb-4 mb-6">
                                <h2 className="text-xl font-black text-white">Informasi Profil</h2>
                                <p className="text-sm text-gray-400">Perbarui nama toko dan alamat email Anda.</p>
                            </div>

                            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
                                <div className="grid gap-2">
                                    <Label htmlFor="name" className="text-gray-400 font-bold">Nama Toko</Label>
                                    <Input
                                        id="name"
                                        className="mt-1 block w-full bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500"
                                        {...register('name')}
                                        autoComplete="name"
                                        placeholder="Nama Lengkap"
                                    />
                                    <InputError className="mt-2 text-red-400" message={errors.name?.message as string || serverErrors.name} />
                                </div>

                                <div className="grid gap-2">
                                    <Label htmlFor="email" className="text-gray-400 font-bold">Alamat Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        className="mt-1 block w-full bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500"
                                        {...register('email')}
                                        autoComplete="username"
                                        placeholder="Alamat Email"
                                    />
                                    <InputError className="mt-2 text-red-400" message={errors.email?.message as string || serverErrors.email} />
                                </div>

                                {mustVerifyEmail && auth.user.email_verified_at === null && (
                                    <div>
                                        <p className="text-gray-400 -mt-4 text-sm">
                                            Alamat email Anda belum diverifikasi.{' '}
                                            <Link
                                                href={route('verification.send')}
                                                method="post"
                                                as="button"
                                                className="text-orange-500 font-bold hover:text-orange-400 transition-colors duration-300"
                                            >
                                                Klik di sini untuk mengirim ulang email verifikasi.
                                            </Link>
                                        </p>

                                        {status === 'verification-link-sent' && (
                                            <div className="mt-2 text-sm font-bold text-green-400">
                                                Tautan verifikasi baru telah dikirim ke alamat email Anda.
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
                                    <Button 
                                        disabled={isSubmitting}
                                        className="bg-orange-600 px-8 rounded-xl font-black text-white hover:bg-orange-500 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
                                    >
                                        Simpan Perubahan
                                    </Button>

                                    <Transition
                                        show={isSubmitSuccessful && Object.keys(serverErrors).length === 0}
                                        enter="transition ease-in-out duration-300"
                                        enterFrom="opacity-0 translate-x-2"
                                        enterTo="opacity-100 translate-x-0"
                                        leave="transition ease-in-out duration-300"
                                        leaveFrom="opacity-100 translate-x-0"
                                        leaveTo="opacity-0 translate-x-2"
                                    >
                                        <p className="text-sm font-bold text-green-400">Tersimpan</p>
                                    </Transition>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Delete Account Section */}
                    <div className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 p-8">
                        <div className="dark">
                            <DeleteUser />
                        </div>
                    </div>

                </div>
            </div>
        </DashboardAdmin>
    );
}
