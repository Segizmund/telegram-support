import { Head, usePage, Link } from '@inertiajs/react';
import { useEffect, useState, useRef } from 'react';
import type { PageProps } from '@/types/index';

interface TicketsStats {
  new: number;
  in_progress: number;
  resolved: number;
}

interface DashboardProps {
  telegramUsers: number;
  tickets: TicketsStats;
}

function isEqual(a: DashboardProps, b: DashboardProps): boolean {
  return (
    a.telegramUsers === b.telegramUsers &&
    a.tickets.new === b.tickets.new &&
    a.tickets.in_progress === b.tickets.in_progress &&
    a.tickets.resolved === b.tickets.resolved
  );
}

export default function Dashboard(props: DashboardProps) {
    const { auth } = usePage<PageProps>().props;
    const [data, setData] = useState<DashboardProps>(props);

    const fetchStats = async () => {
        try {
        const res = await fetch('/api/dashboard/stats', {
            credentials: 'include'
        });
        
        if (res.ok) {
            const newData: DashboardProps = await res.json();

            setData(prevData => {
            if (!isEqual(prevData, newData)) {
                console.log('Данные изменились — обновляем UI');
                return newData;
            }
            console.log('Данные не изменились — пропускаем обновление');
            return prevData;
            });
        }
        } catch (error) {
        console.error('Ошибка при обновлении статистики:', error);
        }
    };

    useEffect(() => {
        const interval = setInterval(fetchStats, 5000);
        return () => clearInterval(interval);
    }, []);

    const { telegramUsers, tickets } = data;
    return (
        <>
            <Head title="Dashboard" />
            <div className='grid grid-cols-12 gap-5'>
                <Link href={route('telegramUsers')} className='col-span-7 flex justify-between items-center gap-3 font-medium w-full bg-white p-5 border rounded-xl text-center shadow hover:shadow-xl transition duration-300 ease-linear cursor-pointer'>
                    Всего пользователей
                    <span className='text-white bg-[#5B4FA6] w-12 h-12 rounded-full flex items-center justify-center'>
                        {telegramUsers}
                    </span>
                </Link>
                <Link href={route('tickets.status', 'new')} className='col-span-5 flex justify-between items-center gap-3 font-medium w-full bg-white p-5 border rounded-xl text-center shadow hover:shadow-xl transition duration-300 ease-linear cursor-pointer'>
                    Новые заявки
                    <span className='text-white bg-[#5B4FA6] w-12 h-12 rounded-full flex items-center justify-center'>
                        {tickets.new}
                    </span>
                </Link>
                <Link href={route('tickets.status', 'in_progress')} className='col-span-5 flex justify-between items-center gap-3 font-medium w-full bg-white p-5 border rounded-xl text-center shadow hover:shadow-xl transition duration-300 ease-linear cursor-pointer'>
                    Заявки в работе
                    <span className='text-white bg-[#5B4FA6] w-12 h-12 rounded-full flex items-center justify-center'>
                        {tickets.in_progress}
                    </span>
                </Link>
                <Link href={route('tickets.status', 'resolved')} className='col-span-7 flex justify-between items-center gap-3 font-medium w-full bg-white p-5 border rounded-xl text-center shadow hover:shadow-xl transition duration-300 ease-linear cursor-pointer'>
                    Закрытые заявки
                    <span className='text-white bg-[#5B4FA6] w-12 h-12 rounded-full flex items-center justify-center'>
                        {tickets.resolved}
                    </span>
                </Link>
            </div>
        </>
    );
}
