<?php

namespace App\Services;

use App\Models\TelegramUser;
use App\Models\SupportTicket;
use App\Services\TelegramMessageService;

class DialogsService
{
    public static function getDialogs()
    {
        return SupportTicket::with('telegramUser','lastMessage')
            ->whereNot('status', 'resolved')
            ->orderBy('updated_at', 'desc')
            ->get();
    }

    public static function showDialog(int $id)
    {
        return SupportTicket::with('telegramUser', 'messages')
            ->where('id', $id)
            ->firstOrFail();
    }

    public static function toggleVisibleDialog(int $id, string $status)
    {
        $ticket = SupportTicket::where('id', $id)->firstOrFail();
        $ticket->update([
            'status' => $status
        ]);
        return $ticket;
    }

    public static function resolvedDialog(int $id, string $status)
    {
        $ticket = SupportTicket::where('id', $id)->firstOrFail();
        $ticket->update([
            'status' => $status
        ]);

        $text = 'Данный диалог завершен. Спасибо за обращение! Ваше следующее сообщение автоматически создаст новый тикет в службе поддержки.';
        
        TelegramMessageService::sendReply((int)$ticket->id, $text);
        
        return $ticket;
    }
}