<?php

namespace App\Http\Controllers\Webhook;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Log;
use App\Models\TelegramUser;
use App\Models\SupportTicket;
use App\Models\Message;
use App\Services\TelegramMessageService;

class TelegramWebhookController extends Controller
{
    /**
     * Установка вебхука (для настройки)
     */
    public function setWebhook(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'url' => 'required|url|starts_with:https://'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'error' => 'Требуется параметр ?url=HTTPS://...',
                'messages' => $validator->errors()
            ], 400);
        }

        $baseUrl = rtrim($validator->validated()['url'], '/');
        $webhookUrl = $baseUrl . '/api/telegram/webhook';
        $token = env('TELEGRAM_BOT_TOKEN');

        if (! $token) {
            return response()->json(['error' => 'TELEGRAM_BOT_TOKEN не задан'], 500);
        }

        try {
            $response = Http::post("https://api.telegram.org/bot{$token}/setWebhook", [
                'url' => $webhookUrl,
            ]);
            $data = $response->json();

            if ($data['ok'] ?? false) {
                return response()->json([
                    'success' => true,
                    'webhook_url' => $webhookUrl,
                    'telegram_response' => $data
                ]);
            } else {
                return response()->json([
                    'error' => 'Ошибка Telegram API',
                    'description' => $data['description'] ?? 'unknown'
                ], 500);
            }
        } catch (\Exception $e) {
            return response()->json([
                'error' => 'Не удалось подключиться к Telegram',
                'message' => $e->getMessage()
            ], 502);
        }
    }

    /**
     * Основной обработчик вебхука от Telegram
     */
    public function handle(Request $request)
    {
        try {
            $payload = $request->all();
            Log::info('📥 Telegram webhook received', $payload);

            if (!isset($payload['message']['text'])) {
                return response()->json(['ok' => true]);
            }

            $text = $payload['message']['text'];
            $chatId = $payload['message']['chat']['id'];

            if (str_starts_with($text, '/')) {
                $this->handleCommand($text, $chatId);
            } else {
                $this->handleSupportMessage($payload['message']);
            }

            return response()->json(['ok' => true]);
        } catch (\Exception $e) {
            Log::error('💥 Критическая ошибка в вебхуке', [
                'message' => $e->getMessage(),
                'trace' => $e->getTraceAsString(),
                'payload' => $request->all(),
            ]);
            return response()->json(['ok' => true]);
        }
    }

    /**
     * Обработка команд (/start, /help и т.д.)
     */
    private function handleCommand(string $command, int $chatId): void
    {
        $baseCommand = explode(' ', $command)[0];

        match ($baseCommand) {
            '/start' => $this->sendTelegramMessage($chatId, "Привет! Это техподдержка. Напишите свой вопрос."),
            '/help' => $this->sendTelegramMessage($chatId, "Напишите свой вопрос, и мы ответим в ближайшее время."),
            '/restart', '/menu' => $this->sendTelegramMessage($chatId, "Меню обновлено. Чем могу помочь?"),
            default => $this->sendTelegramMessage($chatId, "Неизвестная команда. Напишите свой вопрос.")
        };
    }

    /**
     * Обработка входящего сообщения от пользователя
     */
    private function handleSupportMessage(array $message): void
    {
        $chatId = $message['chat']['id'];
        $from = $message['from'];

        // Сохраняем или обновляем пользователя
        $user = TelegramUser::updateOrCreate(
            ['telegram_id' => $from['id']],
            [
                'first_name' => $from['first_name'] ?? null,
                'last_name' => $from['last_name'] ?? null,
                'username' => $from['username'] ?? null,
                'language_code' => $from['language_code'] ?? null,
                'is_bot' => $from['is_bot'] ?? false,
                'first_seen_at' => now(),
            ]
        );

        $ticket = SupportTicket::where('chat_id', $chatId)
            ->where('status', '!=', 'resolved')
            ->first();

        // 2. Если такого нет создаем новый
        if (!$ticket) {
            $ticket = SupportTicket::create([
                'chat_id'          => $chatId,
                'telegram_user_id' => $user->id,
                'status'           => 'new',
                'subject'          => 'Новое обращение',
            ]);
        }

        // Сохраняем входящее сообщение
        Message::create([
            'ticket_id' => $ticket->id,
            'direction' => 'incoming',
            'text' => $message['text'] ?? '',
            'telegram_message_id' => $message['message_id'] ?? null,
        ]);
    }

    /**
     * Отправка сообщения в Telegram (используется только для команд)
     */
    private function sendTelegramMessage(int $chatId, string $text): void
    {
        $token = env('TELEGRAM_BOT_TOKEN');
        if (empty($token)) {
            Log::error('TELEGRAM_BOT_TOKEN не задан!');
            return;
        }

        try {
            $response = Http::post("https://api.telegram.org/bot{$token}/sendMessage", [
                'chat_id' => $chatId,
                'text' => $text,
            ]);

            if (!$response->successful()) {
                Log::error('❌ Telegram API error', [
                    'status' => $response->status(),
                    'body' => $response->body(),
                ]);
            }
        } catch (\Exception $e) {
            Log::error('💥 Ошибка отправки в Telegram', [
                'message' => $e->getMessage(),
            ]);
        }
    }
}