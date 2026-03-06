<?php

namespace App\Http\Controllers\Dialogs;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Services\DialogsService;
use Inertia\Response;
use Inertia\Inertia;

class DialogController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Inertia::render('Dialogs/DialogsList', [
            'dialogs' => DialogsService::getDialogs(),
        ]);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|string'
        ]);

        DialogsService::resolvedDialog((int)$id, $request->status);

        return back()
            ->with('success', 'Обращение успешно закрыто');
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
