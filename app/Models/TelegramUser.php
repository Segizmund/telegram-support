<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class TelegramUser extends Model
{
    protected $fillable = [
        'telegram_id',
        'first_name',
        'last_name',
        'username',
        'language_code',
        'is_bot',
        'first_seen_at',
    ];

    protected $casts = [
        'is_bot' => 'boolean',
    ];

    public function tickets()
    {
        return $this->hasMany(SupportTicket::class, 'telegram_user_id');
    }
}
