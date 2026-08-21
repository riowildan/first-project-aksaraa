<?php

declare(strict_types=1);

namespace Database\Seeders;

use App\Models\Category;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name'        => 'Tenda & Shelter',
                'slug'        => 'tenda-shelter',
                'description' => 'Tenda dome, tenda ultralight, hammock, dan flysheet untuk bermalam di alam terbuka',
                'image'       => 'images/categories/tenda-shelter.jpg',
            ],
            [
                'name'        => 'Ransel & Tas',
                'slug'        => 'ransel-tas',
                'description' => 'Carrier, daypack, dan tas pinggang untuk membawa perlengkapan hiking',
                'image'       => 'images/categories/ransel-tas.jpg',
            ],
            [
                'name'        => 'Sepatu & Alas Kaki',
                'slug'        => 'sepatu-alas-kaki',
                'description' => 'Sepatu gunung, sandal trekking, dan gaiter untuk berbagai medan',
                'image'       => 'images/categories/sepatu-alas-kaki.jpg',
            ],
            [
                'name'        => 'Pakaian Outdoor',
                'slug'        => 'pakaian-outdoor',
                'description' => 'Jaket windbreaker, baselayer, celana trekking, dan aksesoris pakaian gunung',
                'image'       => 'images/categories/pakaian-outdoor.jpg',
            ],
            [
                'name'        => 'Navigasi & Elektronik',
                'slug'        => 'navigasi-elektronik',
                'description' => 'Kompas, GPS, headlamp, powerbank solar, dan peralatan elektronik hiking',
                'image'       => 'images/categories/navigasi-elektronik.jpg',
            ],
            [
                'name'        => 'Peralatan Masak',
                'slug'        => 'peralatan-masak',
                'description' => 'Kompor portable, nesting, water filter, dan peralatan memasak outdoor',
                'image'       => 'images/categories/peralatan-masak.jpg',
            ],
            [
                'name'        => 'Keselamatan & P3K',
                'slug'        => 'keselamatan-p3k',
                'description' => 'Sleeping bag, matras, kotak P3K, tali webbing, dan perlengkapan survival',
                'image'       => 'images/categories/keselamatan-p3k.jpg',
            ],
            [
                'name'        => 'Aksesoris Hiking',
                'slug'        => 'aksesoris-hiking',
                'description' => 'Trekking pole, gaiter, cover bag, dan aksesoris pelengkap petualangan',
                'image'       => 'images/categories/aksesoris-hiking.jpg',
            ],
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
}
