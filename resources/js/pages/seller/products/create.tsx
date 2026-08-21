import EcommerceLayout from '@/layouts/ecommerce-layout';
import { Head, router, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, PackagePlus, Image as ImageIcon, Mountain } from 'lucide-react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useState, useEffect } from 'react';

import InputError from '@/components/input-error';
import DashboardAdmin from '@/layouts/dashboard-admin';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const productSchema = z.object({
    name: z.string().min(1, "Nama produk tidak boleh kosong"),
    category_id: z.string().min(1, "Kategori harus dipilih"),
    description: z.string().min(1, "Deskripsi produk tidak boleh kosong"),
    price: z.coerce.number().min(1, "Harga minimal 1"),
    stock: z.coerce.number().min(0, "Stok tidak boleh negatif"),
    image: z.any().refine((file) => file !== null && file !== undefined && file !== '', "Gambar produk wajib diunggah"),
});

type ProductSchema = z.infer<typeof productSchema>;

interface Category {
    id: number;
    name: string;
}

export default function Create({ categories = [] }: { categories?: Category[] }) {
    const { errors: serverErrors } = usePage().props as unknown as { errors: Record<string, string> };
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        control,
        setValue,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<z.input<typeof productSchema>>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            name: '',
            category_id: '',
            description: '',
            price: undefined as any,
            stock: undefined as any,
            image: null,
        },
    });

    const imageFile = watch('image');

    const onSubmit = (data: any) => {
        router.post('/seller/products', data);
    };

    useEffect(() => {
        return () => {
            if (imagePreview) URL.revokeObjectURL(imagePreview);
        };
    }, [imagePreview]);

    return (
        <DashboardAdmin>
            <Head title="Tambah Gear Baru - Aksara Adventure" />

            <div className="py-6 min-h-screen">
                <div className="mx-auto max-w-[1400px]">
                    
                    {/* Header Section */}
                    <div className="mb-8 flex flex-col items-start gap-4 bg-gray-900 p-8 rounded-3xl shadow-xl border border-gray-800 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
                        
                        <div className="relative z-10">
                            <Link href="/seller/products" className="inline-flex items-center text-sm font-bold text-orange-500 hover:text-orange-400 transition-colors mb-3">
                                <ArrowLeft className="mr-1 h-4 w-4" /> Kembali ke Inventaris
                            </Link>
                            <div className="flex items-center gap-4 mt-2">
                                <div className="p-3 bg-orange-500/20 border border-orange-500/30 text-orange-500 rounded-xl">
                                    <PackagePlus className="h-6 w-6" />
                                </div>
                                <div>
                                    <h1 className="text-2xl font-black tracking-tight text-white flex items-center gap-2">
                                        Tambah Gear Baru <Mountain className="h-5 w-5 text-gray-500" />
                                    </h1>
                                    <p className="text-gray-400 text-sm mt-1">Lengkapi informasi di bawah ini untuk menambahkan perlengkapan baru di toko Anda.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Form Section */}
                    <form onSubmit={handleSubmit(onSubmit)} className="bg-gray-900 rounded-3xl shadow-xl border border-gray-800 overflow-hidden relative">
                        <div className="p-8 space-y-8">
                            
                            {/* Basic Info Section */}
                            <div>
                                <h3 className="text-lg font-black text-white mb-4 border-b border-gray-800 pb-2 flex items-center">
                                    Informasi Dasar
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <Label htmlFor="name" className="mb-2 block text-gray-400 font-bold">Nama Gear</Label>
                                        <Input 
                                            id="name" 
                                            type="text"
                                            placeholder="Cth. Sepatu Gunung Waterproof..."
                                            className="bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500"
                                            {...register('name')}
                                        />
                                        <InputError message={errors.name?.message || serverErrors.name} className="mt-2 text-red-400" />
                                    </div>
                                    
                                    <div>
                                        <Label htmlFor="category_id" className="mb-2 block text-gray-400 font-bold">Kategori</Label>
                                        <Controller
                                            name="category_id"
                                            control={control}
                                            render={({ field }) => (
                                                <Select onValueChange={field.onChange} value={field.value}>
                                                    <SelectTrigger id="category_id" className="bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500">
                                                        <SelectValue placeholder="Pilih kategori gear..." />
                                                    </SelectTrigger>
                                                    <SelectContent className="bg-gray-900 border-gray-700 text-white">
                                                        {categories.map(cat => (
                                                            <SelectItem key={cat.id} value={cat.id.toString()} className="focus:bg-gray-800 focus:text-white cursor-pointer">
                                                                {cat.name}
                                                            </SelectItem>
                                                        ))}
                                                    </SelectContent>
                                                </Select>
                                            )}
                                        />
                                        <InputError message={errors.category_id?.message || serverErrors.category_id} className="mt-2 text-red-400" />
                                    </div>

                                    <div>
                                        <Label htmlFor="description" className="mb-2 block text-gray-400 font-bold">Deskripsi Spesifikasi</Label>
                                        <Textarea 
                                            id="description" 
                                            rows={5}
                                            placeholder="Tuliskan spesifikasi bahan, ukuran, dan fitur unggulan gear..."
                                            className="bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500"
                                            {...register('description')}
                                        />
                                        <InputError message={errors.description?.message || serverErrors.description} className="mt-2 text-red-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Pricing & Inventory */}
                            <div>
                                <h3 className="text-lg font-black text-white mb-4 border-b border-gray-800 pb-2">Harga & Stok</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <Label htmlFor="price" className="mb-2 block text-gray-400 font-bold">Harga Jual (Rp)</Label>
                                        <div className="relative">
                                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                                <span className="text-gray-500 font-bold sm:text-sm">Rp</span>
                                            </div>
                                            <Input 
                                                id="price" 
                                                type="number" 
                                                min="0"
                                                className="pl-12 bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500 font-black text-lg"
                                                placeholder="0"
                                                {...register('price')}
                                            />
                                        </div>
                                        <InputError message={errors.price?.message || serverErrors.price} className="mt-2 text-red-400" />
                                    </div>

                                    <div>
                                        <Label htmlFor="stock" className="mb-2 block text-gray-400 font-bold">Stok Tersedia</Label>
                                        <Input 
                                            id="stock" 
                                            type="number" 
                                            min="0"
                                            placeholder="0"
                                            className="bg-gray-950 border-gray-700 text-white focus:border-orange-500 focus:ring-orange-500 font-black text-lg"
                                            {...register('stock')}
                                        />
                                        <InputError message={errors.stock?.message || serverErrors.stock} className="mt-2 text-red-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Media Section */}
                            <div>
                                <h3 className="text-lg font-black text-white mb-4 border-b border-gray-800 pb-2">Foto Produk</h3>
                                {imagePreview && (
                                    <div className="mb-4">
                                        <p className="text-sm font-bold text-gray-400 mb-2">Pratinjau Foto:</p>
                                        <div className="h-40 w-40 rounded-xl border border-gray-700 overflow-hidden bg-gray-950 p-1">
                                            <img src={imagePreview} alt="Preview" className="h-full w-full object-cover object-center rounded-lg" />
                                        </div>
                                    </div>
                                )}
                                <div className="mt-2 flex justify-center rounded-2xl border-2 border-dashed border-gray-700 px-6 py-12 bg-gray-950 hover:bg-gray-900 transition-colors group cursor-pointer relative">
                                    <div className="text-center relative z-10 pointer-events-none">
                                        <ImageIcon className="mx-auto h-12 w-12 text-gray-600 group-hover:text-orange-500 transition-colors" aria-hidden="true" />
                                        <div className="mt-4 flex text-sm leading-6 text-gray-400 justify-center">
                                            <label htmlFor="image" className="relative cursor-pointer rounded-lg bg-gray-800 px-4 py-2 font-bold text-orange-500 focus-within:outline-none hover:bg-gray-700 border border-gray-700 shadow-sm pointer-events-auto">
                                                <span>Pilih File Foto</span>
                                                <input 
                                                    id="image" 
                                                    type="file" 
                                                    className="sr-only" 
                                                    accept="image/*" 
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0] || null;
                                                        setValue('image', file, { shouldValidate: true });
                                                        if (file) setImagePreview(URL.createObjectURL(file));
                                                        else setImagePreview(null);
                                                    }}
                                                />
                                            </label>
                                        </div>
                                        <p className="text-xs leading-5 text-gray-500 mt-3 font-medium">
                                            {imageFile ? imageFile.name : 'Format PNG, JPG, GIF hingga 2MB'}
                                        </p>
                                    </div>
                                </div>
                                <InputError message={errors.image?.message as string || serverErrors.image} className="mt-2 text-red-400" />
                            </div>

                        </div>
                        
                        <div className="bg-gray-950/50 px-8 py-6 flex items-center justify-end gap-4 border-t border-gray-800">
                            <Link href="/seller/products" className="text-sm font-bold text-gray-400 hover:text-white px-4 py-2 transition-colors">
                                Batal
                            </Link>
                            <Button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="bg-orange-600 px-8 py-6 rounded-xl font-black text-white hover:bg-orange-500 shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40"
                            >
                                {isSubmitting ? 'Menyimpan...' : 'Simpan Produk'}
                            </Button>
                        </div>
                    </form>

                </div>
            </div>
        </DashboardAdmin>
    );
}
