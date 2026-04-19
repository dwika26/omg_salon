<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\AppointmentController;
use App\Http\Controllers\AdminDashboardController;
use App\Http\Controllers\BookkeepingController;
use App\Http\Controllers\Admin\StaffController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/* |-------------------------------------------------------------------------- | Web Routes |-------------------------------------------------------------------------- | | Here is where you can register web routes for your application. These | routes are loaded by the RouteServiceProvider within a group which | contains the "web" middleware group. Now create something great! | */

Route::get('/', [\App\Http\Controllers\LandingController::class, 'welcome'])->name('welcome');

Route::get('/treatment', [\App\Http\Controllers\LandingController::class, 'treatment'])->name('treatment');

Route::get('/dashboard', [DashboardController::class, 'index'])
    ->middleware(['auth', 'verified'])
    ->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::post('/appointments', [AppointmentController::class, 'store'])->name('appointments.store');
    Route::delete('/appointments/{appointment}', [AppointmentController::class, 'destroy'])->name('appointments.destroy');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class , 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class , 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class , 'destroy'])->name('profile.destroy');
});

require __DIR__ . '/auth.php';

Route::middleware(['auth', \App\Http\Middleware\IsAdmin::class])->prefix('admin')->group(function () {
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');
    Route::patch('/appointments/{id}/respond', [AdminDashboardController::class, 'respond'])->name('admin.appointments.respond');
    Route::patch('/appointments/{id}/complete', [AdminDashboardController::class, 'complete'])->name('admin.appointments.complete');

    // Bookkeeping
    Route::get('/bookkeeping', [BookkeepingController::class, 'index'])->name('admin.bookkeeping.index');
    Route::post('/bookkeeping/walkin', [BookkeepingController::class, 'storeWalkin'])->name('admin.bookkeeping.walkin');
    Route::post('/bookkeeping/visit', [BookkeepingController::class, 'logVisit'])->name('admin.bookkeeping.visit');

    // Content Management
    Route::get('/content', [\App\Http\Controllers\Admin\ContentManagerController::class, 'index'])->name('admin.content.index');
    Route::post('/content/category', [\App\Http\Controllers\Admin\ContentManagerController::class, 'storeCategory'])->name('admin.content.category.store');
    Route::post('/content/treatment', [\App\Http\Controllers\Admin\ContentManagerController::class, 'storeTreatment'])->name('admin.content.treatment.store');
    Route::patch('/content/treatment/{id}', [\App\Http\Controllers\Admin\ContentManagerController::class, 'updateTreatment'])->name('admin.content.treatment.update');
    Route::delete('/content/treatment/{id}', [\App\Http\Controllers\Admin\ContentManagerController::class, 'destroyTreatment'])->name('admin.content.treatment.destroy');
    Route::post('/content/gallery', [\App\Http\Controllers\Admin\ContentManagerController::class, 'storeGallery'])->name('admin.content.gallery.store');
    Route::delete('/content/gallery/{id}', [\App\Http\Controllers\Admin\ContentManagerController::class, 'destroyGallery'])->name('admin.content.gallery.destroy');

    // Staff / Team Management
    Route::resource('staff', StaffController::class)->except(['create', 'show', 'edit']);
});
