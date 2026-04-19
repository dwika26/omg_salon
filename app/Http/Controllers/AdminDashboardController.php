<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Appointment;
use App\Models\Staff;
use App\Models\Transaction;
use App\Models\Attendance;
use Carbon\Carbon;

class AdminDashboardController extends Controller
{
    public function index()
    {
        // 1. Fetch appointments with user relation, order by recent
        $appointments = Appointment::with('user')->orderBy('created_at', 'desc')->get();
        // Fetch staffs to populate dropdown
        $staffs = Staff::all();

        // 2. Statistics Calculation
        $totalBookingsToday = $appointments->filter(function($appt) {
            return Carbon::parse($appt->created_at)->isToday();
        })->count();

        $pendingRequests = $appointments->where('status', 'Pending')->count();

        // 3. Revenue Estimation Calculation
        $revenueEstimate = 0;
        foreach ($appointments as $appt) {
            if ($appt->status !== 'Cancelled') { // Assume we calculate revenue for active bookings
                if ($appt->price) {
                    // Extract first sequence of digits
                    preg_match('/\d+/', $appt->price, $matches);
                    if (!empty($matches)) {
                        $baseValue = (int)$matches[0];
                        // If it contains "K", multiply by 1000
                        if (stripos($appt->price, 'K') !== false) {
                            $baseValue *= 1000;
                        }
                        $revenueEstimate += $baseValue;
                    }
                }
            }
        }

        return Inertia::render('Admin/Dashboard', [
            'appointments' => $appointments,
            'staffs' => $staffs,
            'stats' => [
                'today' => $totalBookingsToday,
                'pending' => $pendingRequests,
                'revenue' => $revenueEstimate
            ]
        ]);
    }

    public function respond(Request $request, $id)
    {
        $appointment = Appointment::findOrFail($id);
        
        $appointment->update([
            'status' => 'Responded'
        ]);

        return redirect()->back();
    }

    public function complete(Request $request, $id)
    {
        $validated = $request->validate([
            'staff_id' => 'required|exists:staffs,id'
        ]);

        $appointment = Appointment::findOrFail($id);
        $staff = Staff::find($validated['staff_id']);
        
        $appointment->update([
            'status' => 'Completed'
        ]);

        // Extract integer price safely from appointment string "Rp 150K"
        $price = 0;
        preg_match('/\d+/', $appointment->price, $matches);
        if (!empty($matches)) {
            $baseValue = (int)$matches[0];
            if (stripos($appointment->price, 'K') !== false) {
                $baseValue *= 1000;
            }
            $price = $baseValue;
        }

        $commission_amount = 0;
        if ($staff->salary_type === 'Commission') {
            $commission_amount = $price * $staff->base_amount;
        }

        Transaction::create([
            'appointment_id' => $appointment->id,
            'service_name' => $appointment->specific_treatment,
            'price' => $price,
            'staff_id' => $staff->id,
            'commission_amount' => $commission_amount
        ]);

        return redirect()->back();
    }
}
