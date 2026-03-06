<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\DashboardStatsService;
use App\Models\TelegramUser;
use App\Models\SupportTicket;

class ApiDashboardController extends Controller
{
    public function stats()
    {
        return response()->json(DashboardStatsService::getStats());
    }

    public function telegramUsers(Request $request)
    {
        return response()->json(DashboardStatsService::getTelegramUsers());
    }

    public function tickets(Request $request, $status)
    {
        return response()->json(DashboardStatsService::getTickets($status));
    }
}