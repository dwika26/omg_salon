<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('staffs', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('salary_type')->default('Commission'); // 'Fixed' or 'Commission'
            $table->decimal('base_amount', 12, 2)->nullable(); // e.g., 0.3 for 30% or 75000 for Fixed
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('staffs');
    }
};
