import { Head, usePage, Link } from '@inertiajs/react';
import { useEffect, useState, useRef } from 'react';
import type { PageProps } from '@/types/index';
import type { PaginatedTelegramUsers } from '@/types/telegram';
import { formatDate } from '@/Functions/FormateDate';

interface TelegramUsersProps {
  users: PaginatedTelegramUsers;
}

function isEqualPaginated(a: PaginatedTelegramUsers, b: PaginatedTelegramUsers): boolean {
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
    const userA = a.data[i];
    const userB = b.data[i];
    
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
  }

  return true;
}

export default function telegramUsers(props: TelegramUsersProps) {
    console.log(props)
    const { auth } = usePage<PageProps>().props;
    const [users, setUsers] = useState<PaginatedTelegramUsers>(props.telegramUsers);

    const fetchUsers = async (page: number = 1) => {
        try {
        const res = await fetch(`/api/telegram-users?page=${page}`, {
            credentials: 'include',
        });

        if (res.ok) {
            const data: PaginatedTelegramUsers = await res.json();
            
            setUsers(prevUsers => {
            if (!isEqualPaginated(prevUsers, data)) {
                console.log('Данные пользователей изменились — обновляем UI');
                return data;
            }
            console.log('Данные пользователей не изменились — пропускаем обновление');
            return prevUsers;
            });
        }
        } catch (error) {
        console.error('Ошибка при обновлении списка пользователей:', error);
        }
    };

    useEffect(() => {
        const interval = setInterval(() => {
        fetchUsers(users.current_page);
        }, 5000);

        return () => clearInterval(interval);
    }, [users.current_page]);

    return (
    <>
      <Head title="Пользователи Telegram" />

      <div className="p-6">
        <Link href={route('dashboard')} className='text-white bg-[#5B4FA6] w-10 h-10 rounded-full flex justify-center items-center hover:scale-110 transition duration-300 ease-linear mb-3'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
          </svg>
        </Link>
        <h1 className="text-2xl font-bold mb-4">Пользователи Telegram</h1>
        <p className="text-gray-600 mb-6">Всего: {users.total} пользователей</p>

        <div className="space-y-3">
          {users.data.map((user) => (
            <div
              key={user.id}
              className="p-4 border rounded-lg bg-white shadow-sm hover:shadow-md transition duration-300 ease-linear"
            >
              <div className="flex items-center gap-4">
                <div className="font-medium text-gray-900">
                  {user.first_name || '—'} {user.last_name || ''}
                </div>
                {user.username && (
                  <span className="text-sm text-blue-600">@{user.username}</span>
                )}
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  ID: {user.telegram_id}
                </span>
                {user.is_bot && (
                  <span className="text-xs text-red-500 bg-red-100 px-2 py-1 rounded">
                    Бот
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Первый визит: {user.first_seen_at ? formatDate(user.first_seen_at) : '—'}
              </div>
            </div>
          ))}
        </div>

        {/* Пагинация */}
        <div className="mt-8 flex flex-wrap justify-center gap-1">
          {users.links.map((link, index) => {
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
                        link.label === 'pagination.previous' ? 'Назад' : 'Вперед'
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
                {link.label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
