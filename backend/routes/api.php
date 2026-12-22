<?php

use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\QuizController;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function () {
    Route::get('/quiz/questions', [QuizController::class, 'questions']);
    Route::post('/quiz/submit', [QuizController::class, 'submit']);

    Route::get('/products', [ProductController::class, 'index']);
});