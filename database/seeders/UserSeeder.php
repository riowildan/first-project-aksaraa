<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Spatie\Permission\PermissionRegistrar;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        app()[PermissionRegistrar::class]->forgetCachedPermissions();

        $userRole  = Role::firstOrCreate(['name' => 'pembeli']);
        $adminRole = Role::firstOrCreate(['name' => 'penjual']);

        // Generate random buyers
        User::factory(10)->create()->each(function ($user) use ($userRole) {
            $user->assignRole($userRole);
        });

        // ─── Seller 1 – Aksara Adventure (Perlengkapan Lengkap) ───────────────────
        $seller1 = User::create([
            'name'              => 'Aksara Adventure Store',
            'email'             => 'seller@aksaraadventure.id',
            'password'          => Hash::make('password'),
            'phone'             => '081234567890',
            'store_name'        => 'Aksara Adventure',
            'store_description' => 'Toko perlengkapan hiking & outdoor terlengkap dan terpercaya di Indonesia.',
            'email_verified_at' => now(),
        ]);
        $seller1->assignRole($adminRole);

        // ─── Seller 2 – Summit Gear (Spesialis Tenda & Carrier) ───────────────────
        $seller2 = User::create([
            'name'              => 'Summit Gear Indonesia',
            'email'             => 'seller2@aksaraadventure.id',
            'password'          => Hash::make('password'),
            'phone'             => '081234567891',
            'store_name'        => 'Summit Gear',
            'store_description' => 'Spesialis tenda ultralight, carrier, dan perlengkapan summit attack.',
            'email_verified_at' => now(),
        ]);
        $seller2->assignRole($adminRole);

        // ─── Demo Buyer ───────────────────────────────────────────────────────────
        $buyer = User::create([
            'name'              => 'Budi Pendaki',
            'email'             => 'buyer@aksaraadventure.id',
            'password'          => Hash::make('password'),
            'phone'             => '081234567892',
            'email_verified_at' => now(),
        ]);
        $buyer->assignRole($userRole);
    }
}
