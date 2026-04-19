<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('attendances', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('staff_id');
            $table->date('visit_date');
            $table->timestamps();

            $table->foreign('staff_id')->references('id')->on('staffs')->onDelete('cascade');
            $table->unique(['staff_id', 'visit_date']); // Ensure only one visit log per day (optional, but good for logic if they spam click)
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('attendances');
    }
};
