<?php
// app/Models/Ingredient.php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Ingredient extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'type',
        'proteins',
        'fat',
        'carbohydrates',
        'calories',
        'price',
        'image',
        'image_mobile',
        'image_large'
    ];

    protected $casts = [
        'proteins' => 'integer',
        'fat' => 'integer',
        'carbohydrates' => 'integer',
        'calories' => 'integer',
        'price' => 'integer',
    ];
}
