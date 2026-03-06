import type { PaginatedResponse } from './pagination';

export interface TelegramUser {
  id: number;
  telegram_id: number;
  first_name: string | null;
  last_name: string | null;
  username: string | null;
  language_code: string | null;
  is_bot: boolean;
  first_seen_at: string | null;
  created_at: string;
  updated_at: string;
}

export type PaginatedTelegramUsers = PaginatedResponse<TelegramUser>;