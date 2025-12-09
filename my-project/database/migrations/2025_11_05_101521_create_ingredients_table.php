<?php
// database/migrations/xxxx_xx_xx_xxxxxx_create_ingredients_table.php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

class CreateIngredientsTable extends Migration
{
    public function up()
    {
        Schema::create('ingredients', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->enum('type', ['bun', 'sauce', 'main']);
            $table->integer('proteins');
            $table->integer('fat');
            $table->integer('carbohydrates');
            $table->integer('calories');
            $table->integer('price');
            $table->string('image');
            $table->string('image_mobile');
            $table->string('image_large');
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('ingredients');
    }
}
