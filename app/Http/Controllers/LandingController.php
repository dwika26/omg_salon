<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use App\Models\TreatmentCategory;
use App\Models\Gallery;

class LandingController extends Controller
{
    public function welcome()
    {
        $categories = TreatmentCategory::with('treatments')->get();
        $galleries = Gallery::latest()->get();

        return Inertia::render('Welcome', [
            'canLogin' => Route::has('login'),
            'canRegister' => Route::has('register'),
            'laravelVersion' => Application::VERSION,
            'phpVersion' => PHP_VERSION,
            'categories' => $categories,
            'galleries' => $galleries,
        ]);
    }

    public function treatment(Request $request)
    {
        $categories = TreatmentCategory::with('treatments')->get();
        
        return Inertia::render('Treatment', [
            'canLogin' => Route::has('login'),
            'canRegister' => Route::has('register'),
            'categories' => $categories,
        ]);
    }
}
