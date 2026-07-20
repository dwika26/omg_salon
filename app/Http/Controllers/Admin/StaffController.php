<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Staff;
use Illuminate\Http\Request;
use Inertia\Inertia;

class StaffController extends Controller
{
    public function index()
    {
        $staffs = Staff::latest()->get();
        return Inertia::render('Admin/Staff', [
            'staffs' => $staffs
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:255',
            'salary_type' => 'required|in:Fixed,Commission',
            'base_amount' => 'required|numeric|min:0'
        ]);

        if ($validated['salary_type'] === 'Commission' && $validated['base_amount'] >= 1) {
            $validated['base_amount'] = $validated['base_amount'] / 100;
        }

        Staff::create($validated);

        return redirect()->back();
    }

    public function update(Request $request, Staff $staff)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'phone' => 'nullable|string|max:255',
            'salary_type' => 'required|in:Fixed,Commission',
            'base_amount' => 'required|numeric|min:0'
        ]);

        if ($validated['salary_type'] === 'Commission' && $validated['base_amount'] >= 1) {
            $validated['base_amount'] = $validated['base_amount'] / 100;
        }

        $staff->update($validated);

        return redirect()->back();
    }

    public function destroy(Staff $staff)
    {
        $staff->delete();
        return redirect()->back();
    }
}
