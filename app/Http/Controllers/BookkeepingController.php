<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Staff;
use App\Models\Transaction;
use App\Models\Attendance;
use Carbon\Carbon;

class BookkeepingController extends Controller
{
    public function index()
    {
        $staffs = Staff::with(['transactions.appointment.user', 'attendances'])->get();
        $transactions = Transaction::with(['staff', 'appointment.user'])->orderBy('created_at', 'desc')->get();
        
        return Inertia::render('Admin/Bookkeeping', [
            'staffs' => $staffs,
            'transactions' => $transactions
        ]);
    }

    public function storeWalkin(Request $request)
    {
        $validated = $request->validate([
            'walkin_client_name' => 'required|string',
            'service_name' => 'required|string',
            'price' => 'required|integer',
            'staff_id' => 'required|exists:staffs,id'
        ]);

        $staff = Staff::find($validated['staff_id']);
        
        $commission_amount = 0;
        if ($staff->salary_type === 'Commission') {
            $commission_amount = $validated['price'] * $staff->base_amount;
        }

        Transaction::create([
            'walkin_client_name' => $validated['walkin_client_name'],
            'service_name' => $validated['service_name'],
            'price' => $validated['price'],
            'staff_id' => $validated['staff_id'],
            'commission_amount' => $commission_amount
        ]);

        return redirect()->back();
    }

    public function logVisit(Request $request)
    {
        $validated = $request->validate([
            'staff_id' => 'required|exists:staffs,id'
        ]);

        // Prevents logging multiple visits per day if we want strict logging, but a simple create is fine for now
        Attendance::firstOrCreate([
            'staff_id' => $validated['staff_id'],
            'visit_date' => Carbon::today()
        ]);

        return redirect()->back();
    }
}
