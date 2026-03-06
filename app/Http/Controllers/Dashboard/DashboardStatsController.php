<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\DashboardStatsService;
use Inertia\Response;
use Inertia\Inertia;

class DashboardStatsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Dashboard/Dashboard', DashboardStatsService::getStats());
    }

    public function allUsersTelegram()
    {        
        return Inertia::render('Dashboard/TelegramUsers', [
            'telegramUsers' => DashboardStatsService::getTelegramUsers()
        ]);
    }

    public function TicketsList($status)
    {
        return Inertia::render('Dashboard/TicketsList', [
            'tickets' => DashboardStatsService::getTickets($status),
            'status' => $status
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
