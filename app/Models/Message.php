<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Message extends Model
{
    protected $fillable = [
        'ticket_id',
        'direction',
        'text',
        'telegram_message_id',
    ];

    protected $casts = [
        'direction' => 'string',
    ];

    public function ticket()
    {
        return $this->belongsTo(SupportTicket::class);
    }
}
