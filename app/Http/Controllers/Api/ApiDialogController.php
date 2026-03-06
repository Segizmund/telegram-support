<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\DialogsService;
use App\Models\TelegramUser;
use App\Models\SupportTicket;
use App\Services\TelegramMessageService;

class ApiDialogController extends Controller
{
    public function getDialogs()
    {
        return response()->json(DialogsService::getDialogs());
    }

    public function show(string $id)
    {
        $ticket = DialogsService::showDialog((int) $id);
        return response()->json($ticket);
    }

    public function sendMessage(Request $request, $id)
    {
        try {
            $text = $request->input('text');
            
            $message = TelegramMessageService::sendReply((int)$id, $text);

            return response()->json($message);
        } catch (\Throwable $e) {
            return response()->json([
                'status' => 'error',
                'message' => $e->getMessage(),
                'file' => $e->getFile(),
                'line' => $e->getLine(),
            ], 500);
        }
    }

}