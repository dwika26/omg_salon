<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Treatment extends Model
{
    use HasFactory;

    protected $fillable = [
        'treatment_category_id',
        'name',
        'duration_text',
        'price_text',
        'subtitle',
    ];

    public function category()
    {
        return $this->belongsTo(TreatmentCategory::class, 'treatment_category_id');
    }
}
