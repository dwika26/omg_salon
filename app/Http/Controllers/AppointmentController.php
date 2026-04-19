<?php

namespace App\Http\Controllers;

use App\Models\Appointment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AppointmentController extends Controller
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'category' => 'required|string',
            'specific_treatment' => 'required|string',
            'duration' => 'required|string',
            'price' => 'required|string',
            'appointment_datetime' => 'required|date|after:now',
            'notes' => 'nullable|string',
        ]);

        $request->user()->appointments()->create($validated);

        return back()->with('success', 'Appointment specificed successfully!');
    }

    public function destroy(Appointment $appointment)
    {
        if ($appointment->user_id !== Auth::id()) {
            abort(403);
        }

        // Logic check if current time is < 1 hour since appointment was created
        if (now()->diffInMinutes($appointment->created_at) < 60) {
            $appointment->delete();
            return back()->with('success', 'Appointment cancelled.');
        }

        return back()->withErrors(['error' => 'Appointments can only be cancelled within 1 hour of creation.']);
    }
}
