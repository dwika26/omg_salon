<?php
require 'vendor/autoload.php';
$app = require_once 'bootstrap/app.php';
$kernel = $app->make(Illuminate\Contracts\Console\Kernel::class);
$kernel->bootstrap();

$user = App\Models\User::first();
if ($user) {
    $user->role = 'admin';
    $user->save();
    echo 'Admin role successfully assigned to: ' . $user->email . "\n";
} else {
    echo "No users found in database.\n";
}
