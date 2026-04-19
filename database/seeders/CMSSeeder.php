<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\TreatmentCategory;
use App\Models\Treatment;
use App\Models\Gallery;

class CMSSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Seed Categories & Treatments
        $categories = [
            [
                'name' => 'Body Treatment',
                'slug' => 'body-treatment',
                'description' => 'Holistic Body Relaxation',
                'image_path' => 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&q=80&w=800',
                'items' => [
                    ['name' => 'Balinese Massage', 'time' => '60/90 mins', 'price' => 'Rp 150K / Rp 230K'],
                    ['name' => 'Aloe Vera Body Massage', 'time' => '60 mins', 'price' => 'Rp 250K'],
                    ['name' => 'Lomi Lomi / Swedish Massage', 'time' => '60 mins', 'price' => 'Rp 200K / Rp 150K'],
                    ['name' => 'Reflexology', 'time' => '45 mins', 'price' => 'Rp 120K'],
                    ['name' => 'Hot Stone', 'time' => '60 mins', 'price' => 'Rp 300K'],
                    ['name' => 'Aromatherapy', 'time' => '60 mins', 'price' => 'Rp 180K'],
                    ['name' => 'Massage (Back/Foot/Face/Head)', 'time' => '30 mins', 'price' => 'Rp 100K'],
                    ['name' => 'Body Scrub', 'time' => '30 mins', 'price' => 'Rp 100K']
                ]
            ],
            [
                'name' => 'Nail Treatment',
                'slug' => 'nail-treatment',
                'description' => 'Luxury care for your hands and feet',
                'image_path' => 'https://images.unsplash.com/photo-1519014816548-bf5fe059e98b?auto=format&fit=crop&q=80&w=800',
                'items' => [
                    ['name' => 'Manicure / Pedicure', 'time' => 'Service', 'price' => 'Rp 120K / Rp 150K'],
                    ['name' => 'Manicure / Pedicure Gel Polish', 'time' => 'Service', 'price' => 'Rp 230K / Rp 260K'],
                    ['name' => 'Nail Gel Polish', 'time' => 'Service', 'price' => 'Rp 120K'],
                    ['name' => 'Normal Polish', 'time' => 'Service', 'price' => 'Rp 100K'],
                    ['name' => 'Nail Gel Remove', 'time' => 'Service', 'price' => 'Rp 50K'],
                    ['name' => 'Nail Art Flowers', 'time' => 'Per finger', 'price' => 'Rp 10K']
                ]
            ],
            [
                'name' => 'Face Treatment',
                'slug' => 'face-treatment',
                'description' => 'Advanced skincare routines for a glowing complexion',
                'image_path' => 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800',
                'items' => [
                    ['name' => 'Traditional Facial', 'time' => '30 mins', 'price' => 'Rp 120K', 'subtitle' => 'Cleansing, scrub, massage, mask, toner & cream'],
                    ['name' => 'OMG Facial', 'time' => '60 mins', 'price' => 'Rp 170K', 'subtitle' => 'Traditional + comedo extraction, HF, microdermabrasion'],
                    ['name' => 'Instant Glow', 'time' => '70 mins', 'price' => 'Rp 270K', 'subtitle' => 'OMG Facial + Blue laser, PDT'],
                    ['name' => 'Ear Candle', 'time' => '30 mins', 'price' => 'Rp 80K']
                ]
            ],
            [
                'name' => 'Hair Treatment',
                'slug' => 'hair-treatment',
                'description' => 'Nourishing care to restore your crown\'s vitality',
                'image_path' => 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800',
                'items' => [
                    ['name' => 'Hair Creambath / Mask', 'time' => '60 mins', 'price' => 'Rp 150K / Rp 200K'],
                    ['name' => 'Hair Wash and Dry', 'time' => 'Service', 'price' => 'Rp 60K'],
                    ['name' => 'Hair Braiding', 'time' => 'Service', 'price' => 'Rp 300K - 500K'],
                    ['name' => 'Hair Wash + Iron Hair', 'time' => 'Service', 'price' => 'Rp 120K']
                ]
            ],
            [
                'name' => 'Waxing',
                'slug' => 'waxing',
                'description' => 'Smooth and flawless skin with our gentle wax',
                'image_path' => 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=800',
                'items' => [
                    ['name' => 'Underarms', 'time' => 'Service', 'price' => 'Rp 100K'],
                    ['name' => 'Hands / Lower Legs', 'time' => 'Service', 'price' => 'Rp 150K'],
                    ['name' => 'Full Legs', 'time' => 'Service', 'price' => 'Rp 200K'],
                    ['name' => 'Bikini Line', 'time' => 'Service', 'price' => 'Rp 200K']
                ]
            ],
            [
                'name' => 'Signature Packages',
                'slug' => 'packages',
                'description' => 'Curated experiences combining our best services',
                'image_path' => 'https://images.unsplash.com/photo-1540555700478-4cd40076cb4c?auto=format&fit=crop&q=80&w=800',
                'items' => [
                    ['name' => 'Package 1', 'time' => '2.5 Hours', 'price' => 'Rp 380K', 'subtitle' => 'Body Massage, Scrub, Creambath'],
                    ['name' => 'Package 2', 'time' => '2 Hours', 'price' => 'Rp 330K', 'subtitle' => 'Body Massage, Scrub, Hair Wash'],
                    ['name' => 'Package 3', 'time' => '2 Hours', 'price' => 'Rp 330K', 'subtitle' => 'Body Massage, Facial, Manicure'],
                    ['name' => 'Package 4', 'time' => '1.5 Hours', 'price' => 'Rp 280K', 'subtitle' => 'Pedi/Mani, Gel Polish, Gel Remove'],
                    ['name' => 'Package 5', 'time' => '1 Hour', 'price' => 'Rp 200K', 'subtitle' => 'Traditional Facial, Foot Massage']
                ]
            ]
        ];

        foreach ($categories as $catData) {
            $cat = TreatmentCategory::firstOrCreate([
                'slug' => $catData['slug']
            ], [
                'name' => $catData['name'],
                'description' => $catData['description'],
                'image_path' => $catData['image_path'],
            ]);

            foreach ($catData['items'] as $item) {
                Treatment::firstOrCreate([
                    'treatment_category_id' => $cat->id,
                    'name' => $item['name']
                ], [
                    'duration_text' => $item['time'],
                    'price_text' => $item['price'],
                    'subtitle' => $item['subtitle'] ?? null
                ]);
            }
        }

        // 2. Seed Gallery
        $galleryImages = [
            'https://images.unsplash.com/photo-1600334129128-685c5582fcd8?auto=format&fit=crop&w=500&q=80',
            'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=500&q=80',
            'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=500&q=80',
            'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=500&q=80',
            'https://images.unsplash.com/photo-1540555700478-4cd40076cb4c?auto=format&fit=crop&w=500&q=80',
            'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=500&q=80',
        ];

        foreach ($galleryImages as $img) {
            Gallery::firstOrCreate([
                'image_path' => $img
            ]);
        }
    }
}
