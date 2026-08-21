<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Category;
use App\Models\FlashSale;
use App\Models\Product;
use App\Models\ProductImage;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProductSeeder extends Seeder
{
    public function run(): void
    {
        $seller1 = User::where('email', 'seller@aksaraadventure.id')->first();
        $seller2 = User::where('email', 'seller2@aksaraadventure.id')->first();
        $buyer   = User::where('email', 'buyer@aksaraadventure.id')->first();

        $tenda      = Category::where('slug', 'tenda-shelter')->first();
        $ransel     = Category::where('slug', 'ransel-tas')->first();
        $sepatu     = Category::where('slug', 'sepatu-alas-kaki')->first();
        $pakaian    = Category::where('slug', 'pakaian-outdoor')->first();
        $navigasi   = Category::where('slug', 'navigasi-elektronik')->first();
        $masak      = Category::where('slug', 'peralatan-masak')->first();
        $keselamatan = Category::where('slug', 'keselamatan-p3k')->first();
        $aksesoris  = Category::where('slug', 'aksesoris-hiking')->first();

        $reviewComments = [
            'Produk sangat berkualitas, sangat recommended untuk pendaki pemula maupun profesional!',
            'Bahan kuat dan tahan lama, sudah dipakai ke Rinjani dan performa tetap bagus.',
            'Sesuai deskripsi, pengiriman cepat dan packing aman.',
            'Sangat puas! Harga sebanding dengan kualitas yang didapat.',
            'Cocok untuk medan berat, tidak mengecewakan. Akan beli lagi.',
            'Ringan dan nyaman digunakan seharian di jalur pendakian.',
        ];

        $productsData = [

            // ── Tenda & Shelter ─────────────────────────────────────────────────
            [
                'name'         => 'Tenda Dome 2 Orang Ultralight',
                'description'  => 'Tenda dome ultralight dengan bahan ripstop nylon 210T, bobot hanya 1,8 kg. Tahan angin hingga 60 km/jam dan air hujan lebat. Dilengkapi dua pintu dan jendela mesh untuk ventilasi optimal. Cocok untuk pendakian 3 musim.',
                'price'        => 1250000,
                'discount_price' => null,
                'stock'        => 30,
                'category_id'  => $tenda->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Tenda Dome 3 Orang Waterproof 3000mm',
                'description'  => 'Tenda keluarga untuk 3 orang dengan waterproof rating 3000mm. Frame aluminium alloy kuat ringan, mudah didirikan dalam 10 menit. Ideal untuk camping keluarga dan pendakian kelompok.',
                'price'        => 1750000,
                'discount_price' => 1499000,
                'stock'        => 20,
                'category_id'  => $tenda->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Flysheet RIPSTOP 3x4 Meter',
                'description'  => 'Flysheet serba guna dari bahan ripstop nylon dengan pelapis silikon. Tahan air 2000mm, berat hanya 600 gram. Dapat dikonfigurasi berbagai bentuk shelter. Dilengkapi 10 titik webbing pengait.',
                'price'        => 385000,
                'discount_price' => null,
                'stock'        => 60,
                'category_id'  => $tenda->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Hammock Camping Double Nylon',
                'description'  => 'Hammock double berkualitas tinggi dengan kapasitas hingga 200 kg. Bahan parachute nylon 210T yang kuat dan cepat kering. Dilengkapi carabiner stainless dan tali pengait. Berat total hanya 560 gram termasuk tas penyimpanan.',
                'price'        => 299000,
                'discount_price' => 249000,
                'stock'        => 45,
                'category_id'  => $tenda->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],

            // ── Ransel & Tas ─────────────────────────────────────────────────────
            [
                'name'         => 'Carrier 60L Frame Internal',
                'description'  => 'Ransel carrier 60 liter dengan frame internal aluminium yang ergonomis. Sistem hip-belt empuk mendistribusikan beban ke pinggul. Tersedia 3 ukuran punggung (S/M/L). Bahan 420D nylon ripstop, tahan robek dan sobek.',
                'price'        => 1890000,
                'discount_price' => null,
                'stock'        => 25,
                'category_id'  => $ransel->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Daypack Hiking 30L Waterproof',
                'description'  => 'Daypack 30 liter ideal untuk pendakian sehari dan trekking ringan. Bahan 300D polyester dengan lapisan waterproof. Dilengkapi lubang selang hydration pack, kompartemen laptop, dan banyak saku organizer.',
                'price'        => 649000,
                'discount_price' => 549000,
                'stock'        => 40,
                'category_id'  => $ransel->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Raincover Tas 60-80L',
                'description'  => 'Cover hujan untuk carrier berkapasitas 60-80 liter. Bahan taslan waterproof tebal, elastis dan mudah dipasang. Tersedia dalam 3 warna cerah (oranye, hijau, kuning) agar mudah terlihat.',
                'price'        => 125000,
                'discount_price' => null,
                'stock'        => 100,
                'category_id'  => $ransel->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],

            // ── Sepatu & Alas Kaki ───────────────────────────────────────────────
            [
                'name'         => 'Sepatu Gunung High-Cut Waterproof',
                'description'  => 'Sepatu gunung tinggi dengan teknologi membrane waterproof. Outsole Vibram grip kuat di berbagai medan. Collar empuk melindungi pergelangan kaki. Tersedia ukuran 39-45. Cocok untuk pendakian teknis dan trekking berat.',
                'price'        => 2150000,
                'discount_price' => null,
                'stock'        => 20,
                'category_id'  => $sepatu->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Sepatu Trekking Low-Cut Trail',
                'description'  => 'Sepatu trekking low-cut untuk pendakian ringan dan trail running. Ringan hanya 380 gram per pasang. Outsole multi-directional untuk grip optimal. Bagian upper mesh breathable mencegah kaki panas.',
                'price'        => 1350000,
                'discount_price' => 1099000,
                'stock'        => 35,
                'category_id'  => $sepatu->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Sandal Gunung Quick-Dry',
                'description'  => 'Sandal outdoor tahan air untuk river crossing dan camping. Strap adjustable dengan velcro kuat. Outsole anti-slip khusus untuk permukaan basah dan berbatu. Cepat kering dalam 15-20 menit.',
                'price'        => 385000,
                'discount_price' => null,
                'stock'        => 55,
                'category_id'  => $sepatu->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],

            // ── Pakaian Outdoor ───────────────────────────────────────────────────
            [
                'name'         => 'Jaket Gunung Waterproof 3-Layer',
                'description'  => 'Jaket gunung premium 3-layer dengan membran waterproof breathable. Seam-sealed di seluruh jahitan, tahan angin dan hujan lebat. Hood adjustable dengan brim kaku. Dilengkapi 4 saku dengan ritsleting YKK. Tersedia 5 warna.',
                'price'        => 2499000,
                'discount_price' => 1999000,
                'stock'        => 15,
                'category_id'  => $pakaian->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Baselayer Thermal Anti-Bau',
                'description'  => 'Baselayer lengan panjang dengan teknologi anti-odor. Bahan polyester microfiber yang cepat kering dan elastis. Menjaga tubuh tetap hangat di suhu rendah namun tidak membuat gerah. Cocok dipakai sebagai lapisan pertama di gunung.',
                'price'        => 349000,
                'discount_price' => null,
                'stock'        => 60,
                'category_id'  => $pakaian->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Celana Trekking Quick-Dry Convertible',
                'description'  => 'Celana trekking yang bisa dikonversi menjadi celana pendek dengan ritsleting. Bahan 4-way stretch untuk keleluasaan gerak. Quick-dry dalam 20 menit, tahan noda, dan memiliki 6 saku fungsional termasuk saku ritsleting.',
                'price'        => 599000,
                'discount_price' => 499000,
                'stock'        => 50,
                'category_id'  => $pakaian->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],

            // ── Navigasi & Elektronik ─────────────────────────────────────────────
            [
                'name'         => 'Headlamp LED 500 Lumen Rechargeable',
                'description'  => 'Headlamp dengan kekuatan 500 lumen dan 4 mode pencahayaan. Baterai built-in 3000mAh, charge via USB-C dalam 2 jam. Tahan air IPX5, radius cahaya hingga 120 meter. Bobot ringan 85 gram. Ideal untuk pendakian malam hari.',
                'price'        => 285000,
                'discount_price' => null,
                'stock'        => 75,
                'category_id'  => $navigasi->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Kompas Militer Lensatik',
                'description'  => 'Kompas lensatik presisi tinggi dengan skala 360°. Dilengkapi kaca pembesar dan sistem pendegree mil. Casing aluminium kokoh dan tahan banting. Telah digunakan TNI dan pendaki profesional Indonesia.',
                'price'        => 175000,
                'discount_price' => 149000,
                'stock'        => 90,
                'category_id'  => $navigasi->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Power Bank Solar 20000mAh',
                'description'  => 'Power bank dengan panel surya ganda untuk charging di alam bebas. Kapasitas 20000mAh dengan output 22W fast charging. Tahan air IP67, tahan debu dan guncangan. Cocok untuk ekspedisi panjang tanpa listrik.',
                'price'        => 899000,
                'discount_price' => null,
                'stock'        => 30,
                'category_id'  => $navigasi->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],

            // ── Peralatan Masak ───────────────────────────────────────────────────
            [
                'name'         => 'Kompor Portable Butane Windproof',
                'description'  => 'Kompor portable dengan teknologi windproof burner, nyala stabil hingga angin 50 km/jam. Bahan titanium alloy, bobot hanya 280 gram. Piezo ignition otomatis, tidak perlu korek api. Kompatibel dengan tabung gas standar camping.',
                'price'        => 475000,
                'discount_price' => null,
                'stock'        => 40,
                'category_id'  => $masak->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Nesting Titanium Set 3 Pcs',
                'description'  => 'Set nesting titanium terdiri dari 2 panci dan 1 wajan. Bahan titanium murni grade 1, ringan dan tidak bereaksi dengan makanan. Total bobot set hanya 350 gram. Dilengkapi pegangan lipat dan tas penyimpanan mesh.',
                'price'        => 650000,
                'discount_price' => 549000,
                'stock'        => 25,
                'category_id'  => $masak->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Water Filter Straw Survival',
                'description'  => 'Filter air serbaguna yang bisa digunakan langsung dari sumber air alam. Menyaring 99.999% bakteri dan protozoa. Kapasitas filter hingga 1.000 liter air. Ringan hanya 56 gram, mudah dibawa kemana saja. Wajib dimiliki setiap pendaki.',
                'price'        => 225000,
                'discount_price' => null,
                'stock'        => 80,
                'category_id'  => $masak->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],

            // ── Keselamatan & P3K ─────────────────────────────────────────────────
            [
                'name'         => 'Sleeping Bag Mummy -10°C Ultralight',
                'description'  => 'Sleeping bag mummy dengan comfort rating -10°C, ideal untuk puncak-puncak tinggi Indonesia. Isian 800-fill power down sintetis, hipoalergenik. Berat hanya 950 gram, compress ke ukuran 20x30 cm. Dilengkapi carry bag dan repair kit.',
                'price'        => 1650000,
                'discount_price' => null,
                'stock'        => 20,
                'category_id'  => $keselamatan->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Matras Camping Foam Folding',
                'description'  => 'Matras lipat EVA foam tebal 1,5 cm dengan lapisan aluminium foil reflektif. Melindungi dari hawa dingin tanah dan kelembapan. Berat 350 gram, bisa dilipat seukuran buku tebal. Cocok digunakan di dalam tenda maupun bivy.',
                'price'        => 185000,
                'discount_price' => 149000,
                'stock'        => 100,
                'category_id'  => $keselamatan->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Kit P3K Lengkap Outdoor 50 Item',
                'description'  => 'Kotak P3K komprehensif berisi 50 item perlengkapan darurat. Isi meliputi perban elastis, plester berbagai ukuran, antiseptik, gunting medis, pinset, emergency blanket, dan panduan pertolongan pertama. Wadah waterproof IP65.',
                'price'        => 249000,
                'discount_price' => null,
                'stock'        => 70,
                'category_id'  => $keselamatan->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],

            // ── Aksesoris Hiking ──────────────────────────────────────────────────
            [
                'name'         => 'Trekking Pole Carbon Fiber 3 Sesi',
                'description'  => 'Trekking pole sepasang dari carbon fiber T700, ringan hanya 230 gram/batang. Sistem penguncian flip-lock 3 segmen, bisa disetel dari 65-135 cm. Grip EVA anti-slip, dilengkapi rubber tip dan snow basket interchangeable.',
                'price'        => 875000,
                'discount_price' => 749000,
                'stock'        => 35,
                'category_id'  => $aksesoris->id,
                'seller_id'    => $seller2->id,
                'is_active'    => true,
                'is_featured'  => true,
            ],
            [
                'name'         => 'Cover Bag Carrier Anti Air 60-80L',
                'description'  => 'Cover bag berkapasitas 60-80L dari bahan taslan waterproof tebal. Elastis dan mudah dipasang saat hujan tiba-tiba. Tersedia 4 warna mencolok (oranye, hijau, merah, biru) untuk visibilitas tinggi di jalur.',
                'price'        => 95000,
                'discount_price' => null,
                'stock'        => 120,
                'category_id'  => $aksesoris->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
            [
                'name'         => 'Gaiter Kaki Waterproof High-Cut',
                'description'  => 'Gaiter kaki tinggi untuk melindungi celana dan kaki dari lumpur, semak berduri, dan salju. Bahan nylon taslan waterproof dengan ritsleting YKK anti-karat. Tali bawah dari webbing kuat, strap atas dengan velcro lebar.',
                'price'        => 265000,
                'discount_price' => null,
                'stock'        => 50,
                'category_id'  => $aksesoris->id,
                'seller_id'    => $seller1->id,
                'is_active'    => true,
                'is_featured'  => false,
            ],
        ];

        foreach ($productsData as $data) {
            $data['slug'] = Str::slug($data['name']);
            $product = Product::create($data);

            // Buat gambar produk placeholder
            ProductImage::create([
                'product_id' => $product->id,
                'image_path' => 'images/products/' . $product->slug . '.jpg',
                'is_primary'  => true,
            ]);

            // Buat ulasan acak dari buyer
            if ($buyer && rand(0, 1) === 1) {
                Review::create([
                    'product_id' => $product->id,
                    'user_id'    => $buyer->id,
                    'rating'     => rand(4, 5),
                    'comment'    => $reviewComments[array_rand($reviewComments)],
                ]);
            }
        }

        // ── Flash Sale: ambil produk yang ada harga diskon ──────────────────────
        $flashSaleProducts = Product::whereNotNull('discount_price')->take(4)->get();
        foreach ($flashSaleProducts as $product) {
            FlashSale::create([
                'product_id'       => $product->id,
                'starts_at'        => now()->subDay(),
                'ends_at'          => now()->addDays(3),
                'discount_percent' => rand(15, 35),
                'is_active'        => true,
            ]);
        }
    }
}
