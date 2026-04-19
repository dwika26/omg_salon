<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\TreatmentCategory;
use App\Models\Treatment;
use App\Models\Gallery;
use Illuminate\Support\Str;

class ContentManagerController extends Controller
{
    public function index()
    {
        $categories = TreatmentCategory::with('treatments')->get();
        $galleries = Gallery::latest()->get();

        return Inertia::render('Admin/Content', [
            'categories' => $categories,
            'galleries' => $galleries,
        ]);
    }

    public function storeCategory(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string|max:255',
            'image' => 'nullable|image|max:4096',
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = '/storage/' . $request->file('image')->store('categories', 'public');
        }

        TreatmentCategory::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name) . '-' . uniqid(),
            'description' => $request->description,
            'image_path' => $imagePath ?? 'https://images.unsplash.com/photo-1540555700478-4cd40076cb4c?auto=format&fit=crop&q=80&w=800',
        ]);

        return back()->with('success', 'Category Created');
    }

    public function storeTreatment(Request $request)
    {
        $request->validate([
            'treatment_category_id' => 'required|exists:treatment_categories,id',
            'name' => 'required|string|max:255',
            'duration_text' => 'required|string|max:255',
            'price_text' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
        ]);

        Treatment::create($request->all());

        return back()->with('success', 'Treatment added');
    }

    public function updateTreatment(Request $request, $id)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'duration_text' => 'required|string|max:255',
            'price_text' => 'required|string|max:255',
            'subtitle' => 'nullable|string|max:255',
        ]);

        Treatment::findOrFail($id)->update($request->only(['name', 'duration_text', 'price_text', 'subtitle']));

        return back()->with('success', 'Treatment updated');
    }

    public function destroyTreatment($id)
    {
        Treatment::findOrFail($id)->delete();
        return back()->with('success', 'Treatment deleted');
    }

    public function storeGallery(Request $request)
    {
        $request->validate([
            'image' => 'required|image|max:5120',
        ]);

        $path = '/storage/' . $request->file('image')->store('galleries', 'public');

        Gallery::create([
            'image_path' => $path
        ]);

        return back()->with('success', 'Gallery Image Uploaded!');
    }

    public function destroyGallery($id)
    {
        Gallery::findOrFail($id)->delete();
        return back()->with('success', 'Gallery Image Deleted!');
    }
}
