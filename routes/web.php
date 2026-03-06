<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\Webhook\TelegramWebhookController;
use App\Http\Controllers\Dashboard\DashboardStatsController;
use App\Http\Controllers\SupportTicket\SupportTicketController;
use App\Http\Controllers\Dialogs\DialogController;
use App\Http\Controllers\HistoryDialog\HistoryDialogController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

if (app()->environment('local')) {
    Route::get('/telegram/set-webhook', [TelegramWebhookController::class, 'setWebhook']);
}

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
    ]);
})->name('welcome');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/dashboard', [DashboardStatsController::class, 'index'])->name('dashboard');
    Route::get('/telegram-users', [DashboardStatsController::class, 'allUsersTelegram'])->name('telegramUsers');
    Route::get('/tickets/{status}', [DashboardStatsController::class, 'TicketsList'])->name('tickets.status');

    Route::get('/dialogs', [DialogController::class, 'index'])->name('dialogs');
    Route::patch('/dialogs/{id}/status', [DialogController::class, 'updateStatus'])->name('dialogs.updateStatus');

    Route::get('/dialogs/history/{id}', [HistoryDialogController::class, 'index'])->name('dialog.history');
});

require __DIR__.'/auth.php';
