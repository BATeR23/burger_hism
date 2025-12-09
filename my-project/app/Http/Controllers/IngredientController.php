<?php
// app/Http/Controllers/IngredientController.php

namespace App\Http\Controllers;

use App\Models\Ingredient;
use Illuminate\Http\Request;

class IngredientController extends Controller
{
    public function index()
    {
        $ingredients = Ingredient::all();
        return response()->json($ingredients);
    }

    public function show($id)
    {
        $ingredient = Ingredient::findOrFail($id);
        return response()->json($ingredient);
    }

    public function getByType($type)
    {
        $ingredients = Ingredient::where('type', $type)->get();
        return response()->json($ingredients);
    }
}
