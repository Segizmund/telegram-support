<?php

namespace App\Services;

use App\Models\TelegramUser;
use App\Models\SupportTicket;
use App\Services\TelegramMessageService;

class HistoryDialogsService
{
    public static function getHistoryDialog(int $id)
    {
        return SupportTicket::with(['telegramUser', 'messages'])
            ->where('id', $id)
            ->first();
    }

}