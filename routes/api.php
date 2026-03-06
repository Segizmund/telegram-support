<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Webhook\TelegramWebhookController;
use App\Http\Controllers\Api\ApiDashboardController;
use App\Http\Controllers\Api\ApiDialogController;

Route::post('/telegram/webhook', [TelegramWebhookController::class, 'handle']);

Route::group(['middleware' => 'api'], function () {
    Route::middleware('auth:sanctum')->group(function () {
        Route::get('/dashboard/stats', [ApiDashboardController::class, 'stats']);
        Route::get('/telegram-users', [ApiDashboardController::class, 'telegramUsers']);
        Route::get('/tickets/{status}', [ApiDashboardController::class, 'tickets']);

        Route::get('/dialogs', [ApiDialogController::class, 'getDialogs']);

        Route::get('/dialogs/{id}', [ApiDialogController::class, 'show']);
        Route::post('/dialogs/{id}/messages', [ApiDialogController::class, 'sendMessage']);
    });
});