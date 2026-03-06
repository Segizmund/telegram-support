<?php

namespace App\Services;

use App\Models\SupportTicket;
use App\Models\Message;
use Illuminate\Support\Facades\Http;

class TelegramMessageService
{
    public static function sendReply(int $ticketId, string $text): Message
    {
        $ticket = SupportTicket::findOrFail($ticketId);

        $token = env('TELEGRAM_BOT_TOKEN');
        if (empty($token)) {
            throw new \Exception('TELEGRAM_BOT_TOKEN not set');
        }

        $response = Http::post("https://api.telegram.org/bot{$token}/sendMessage", [
            'chat_id' => $ticket->chat_id,
            'text' => $text,
        ]);

        if (!$response->successful()) {
            \Log::error('Telegram API error', $response->json());
        }

        $message = Message::create([
            'ticket_id' => $ticket->id,
            'direction' => 'outgoing',
            'text' => $text,
        ]);

        $ticket->touch();

        if ($ticket->status === 'new') {
            $ticket->update(['status' => 'in_progress']);
        }

        return $message;
    }
}