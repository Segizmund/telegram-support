<?php

namespace App\Services;

use App\Models\TelegramUser;
use App\Models\SupportTicket;

class DashboardStatsService
{
    public static function getStats(): array
    {
        return [
            'telegramUsers' => TelegramUser::count(),
            'tickets' => [
                'new' => SupportTicket::where('status', 'new')->count(),
                'in_progress' => SupportTicket::where('status', 'in_progress')->count(),
                'resolved' => SupportTicket::where('status', 'resolved')->count(),
            ],
        ];
    }

    public static function getTelegramUsers()
    {
        return TelegramUser::paginate(20);
    }

    public static function getTickets($status)
    {
        return SupportTicket::with('telegramUser','firstMessage')
            ->where('status', $status)
            ->paginate(20);
    }

    public static function getDialogs()
    {
        return SupportTicket::with('telegramUser','lastMessage')
            ->whereNot('status', 'resolved')
            ->paginate(20);
    }
}