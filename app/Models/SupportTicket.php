<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class SupportTicket extends Model
{
    protected $fillable = [
        'chat_id',
        'telegram_user_id',
        'status',
        'subject',
    ];

    protected $casts = [
        'status' => 'string',
    ];

    public function telegramUser()
    {
        return $this->belongsTo(TelegramUser::class, 'telegram_user_id');
    }

    public function messages()
    {
        return $this->hasMany(Message::class, 'ticket_id');
    }

    public function firstMessage()
    {
        return $this->hasOne(Message::class, 'ticket_id')->oldest('created_at');
    }

    public function lastMessage()
    {
        return $this->hasOne(Message::class, 'ticket_id')->latest('created_at');
    }
}