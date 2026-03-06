import { Head, usePage, Link } from '@inertiajs/react';
import { useEffect, useState, useRef } from 'react';
import type { PageProps } from '@/types/index';
import type { PaginatedTickets } from '@/types/telegram';
import { formatDate } from '@/Functions/FormateDate';

interface TicketsListProps {
  tickets: PaginatedTickets;
  status: string;
}

function isEqualPaginated(a: PaginatedTickets, b: PaginatedTickets): boolean {
  if (
    a.current_page !== b.current_page ||
    a.last_page !== b.last_page ||
    a.per_page !== b.per_page ||
    a.total !== b.total ||
    a.data.length !== b.data.length
  ) {
    return false;
  }

  for (let i = 0; i < a.data.length; i++) {
    const ticketA = a.data[i];
    const ticketB = b.data[i];

    if (
      ticketA.id !== ticketB.id ||
      ticketA.status !== ticketB.status ||
      ticketA.chat_id !== ticketB.chat_id ||
      ticketA.created_at !== ticketB.created_at
    ) {
      return false;
    }

    const userA = ticketA.telegram_user;
    const userB = ticketB.telegram_user;

    if (
      userA.id !== userB.id ||
      userA.telegram_id !== userB.telegram_id ||
      userA.first_name !== userB.first_name ||
      userA.last_name !== userB.last_name ||
      userA.username !== userB.username ||
      userA.is_bot !== userB.is_bot ||
      userA.first_seen_at !== userB.first_seen_at
    ) {
      return false;
    }

    const msgA = ticketA.messages?.[0];
    const msgB = ticketB.messages?.[0];

    if (
      (msgA?.id ?? null) !== (msgB?.id ?? null) ||
      (msgA?.text ?? null) !== (msgB?.text ?? null) ||
      (msgA?.created_at ?? null) !== (msgB?.created_at ?? null)
    ) {
      return false;
    }
  }

  return true;
}

function getStatusTitle(status: string): string {
  const titles: { [key: string]: string } = {
    new: 'Новых',
    progress: 'В работе',
    resolved: 'Решенных'
  };
  
  return titles[status] || 'Тикеты';
}

export default function TicketsList(props: TicketsListProps) {
    const { auth } = usePage<PageProps>().props;
    const [tickets, setTickets] = useState<PaginatedTickets>(props.tickets);
    const { status } = props;

    const fetchTickets = async (page: number = 1) => {
        try {
            const res = await fetch(`/api/tickets/${status}?page=${page}`, {
                credentials: 'include',
            });

            if (res.ok) {
                const data: PaginatedTickets = await res.json();
                
                setTickets(prevTickets => {
                    if (!isEqualPaginated(prevTickets, data)) {
                        console.log('Данные тикетов изменились — обновляем UI');
                        return data;
                    }
                    console.log('Данные тикетов не изменились — пропускаем обновление');
                    return prevTickets;
                });
            }
        } catch (error) {
            console.error('Ошибка при обновлении списка тикетов:', error);
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
            fetchTickets(tickets.current_page);
        }, 5000);

        return () => clearInterval(interval);
    }, [tickets.current_page, status]);

    const title = getStatusTitle(status);

    return (
    <>
      <Head title={`${title} тикеты`} />

      <div className="p-6">
        <Link href={route('dashboard')} className='text-white bg-[#5B4FA6] w-10 h-10 rounded-full flex justify-center items-center hover:scale-110 transition duration-300 ease-linear mb-3'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
          </svg>
        </Link>
        <h1 className="text-2xl font-bold mb-4">{title} тикеты</h1>
        <p className="text-gray-600 mb-6">Всего {title.toLowerCase()} тикетов: {tickets.total} </p>

        <div className="space-y-3">
          {tickets.data.map((ticket) => (
            <Link href={ title !== 'Решенных' ? route('dialogs') : route('dialog.history', ticket.id)}
              key={ticket.id}
              className="p-4 border flex gap-5 items-center rounded-lg bg-white shadow-sm hover:shadow-md transition duration-300 ease-linear"
            >
              <div className='flex flex-col'>
                <div className="flex items-center gap-4">
                  {ticket.telegram_user.username && (
                    <span className="text-sm text-blue-600">@{ticket.telegram_user.username}</span>
                  )}
                  <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                    ID: {ticket.telegram_user.telegram_id}
                  </span>
                  {ticket.telegram_user.is_bot && (
                    <span className="text-xs text-red-500 bg-red-100 px-2 py-1 rounded">
                      Бот
                    </span>
                  )}
                  {/* Статус тикета */}
                  <span className={`text-xs px-2 py-1 rounded ${
                    ticket.status === 'new' ? 'bg-yellow-100 text-yellow-800' :
                    ticket.status === 'progress' ? 'bg-blue-100 text-blue-800' :
                    ticket.status === 'resolved' ? 'bg-red-100 text-red-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {ticket.status}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Первый визит: {ticket.telegram_user.first_seen_at ? formatDate(ticket.telegram_user.first_seen_at) : '—'}
                </div>
              </div>
              <div className='flex flex-col gap-1'>
                  <span className='text-xs text-gray-500'>Текст обращения:</span>
                  <span className='text-xs bg-gray-100 px-2 py-1 rounded w-fit'>{ticket.first_message.text}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* Пагинация */}
        <div className="mt-8 flex flex-wrap justify-center gap-1">
          {tickets.links.map((link, index) => {
            if (!link.url) {
              return (
                <span
                  key={index}
                  className={`px-3 py-1.5 rounded text-sm font-medium ${
                    link.active
                      ? 'bg-[#5B4FA6] text-white'
                      : 'bg-gray-200 text-gray-700 cursor-default'
                  }`}
                >
                    {
                        link.label === 'pagination.previous' ? 'Назад' : 
                        link.label === 'pagination.next' ? 'Вперед' :
                        link.label
                    }
                </span>
              );
            }

            return (
              <Link
                key={index}
                href={link.url}
                preserveScroll
                className="px-3 py-1.5 bg-white border text-sm font-medium rounded hover:bg-gray-50"
              >
                {link.label === 'pagination.previous' ? 'Назад' : 
                 link.label === 'pagination.next' ? 'Вперед' :
                 link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}