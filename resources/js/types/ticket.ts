import type { PaginatedResponse } from './pagination';
import type { TelegramUser } from './telegram';
import type { Messages } from './messages';

export interface TicketSupport {
  id: number;
  chat_id: number;
  telegram_user_id: number;
  status: string | null;
  subject: string | null;
  created_at: string;
  updated_at: string;
}

export type PaginatedTickets = PaginatedResponse<TicketSupport>;

export interface TicketMessage {
  id: number;
  ticket_id: number;
  text: string;
  direction: 'incoming' | 'outgoing';
  telegram_message_id: number | null;
  status: string;
  created_at: string;
  updated_at: string;
}

// Полный тикет с пользователем и сообщениями
export interface TicketWithDetails {
  id: number;
  chat_id: number;
  telegram_user_id: number;
  status: string | null;
  subject: string | null;
  created_at: string;
  updated_at: string;

  // Связанные сущности
  telegram_user: TelegramUser;
  messages: TicketMessage[];
}