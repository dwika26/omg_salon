<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;

class DashboardController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        $appointments = $user->appointments()->orderBy('created_at', 'desc')->get();

        return Inertia::render('Dashboard', [
            'appointments' => $appointments
        ]);
    }
}
