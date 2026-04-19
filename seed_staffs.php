<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

App\Models\Staff::create(['name' => 'Siska', 'salary_type' => 'Commission', 'base_amount' => 0.3]);
App\Models\Staff::create(['name' => 'Rina', 'salary_type' => 'Fixed', 'base_amount' => 75000]);

echo "Staff seeded successfully!\n";
