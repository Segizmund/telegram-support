import { Head, usePage, Link, router } from '@inertiajs/react';
import { useEffect, useState, FormEvent, useRef } from 'react';
import type { PageProps } from '@/types/index';
import type { TicketWithDetails } from '@/types/ticket';
import { formatDate } from '@/Functions/FormateDate';

interface HistoryDialogProps {
    ticket: TicketWithDetails | null;
}

export default function HistoryDialog({ticket} : HistoryDialogProps){
    
    console.log(ticket);
    return (
        <>
            <Head title={`История тикета №${ticket.id}`} />

            <Link href={route('tickets.status', 'resolved')} className='text-white bg-[#5B4FA6] w-10 h-10 rounded-full flex justify-center items-center hover:scale-110 transition duration-300 ease-linear mb-3'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
                </svg>
            </Link>

            <div className='overflow-hidden flex flex-col h-[350px] justify-between border rounded-md'>
                <div>
                    <div className='p-2 bg-[#5B4FA6] rounded-tl-md rounded-tr-md flex justify-between items-center'>
                        <div className='flex flex-col'>
                            <span className='text-sm text-white'>
                                {ticket?.telegram_user?.first_name}
                            </span>
                            <span className='text-[10px] text-white'>
                                @{ticket?.telegram_user?.username}
                            </span>
                        </div>
                    </div>
                    <div className='p-5 text-[12px] flex flex-col gap-3 h-[297px] overflow-auto'>
                        {
                            ticket?.messages.map((sms) => (
                                <div key={sms.id} className={`flex ${sms.direction === 'incoming' ? 'justify-start' : 'justify-end'}`}>
                                    <div className='flex gap-2 rounded-lg bg-slate-200 p-1.5'>
                                        <span >
                                            {sms.text}
                                        </span>
                                        <span className='text-[9px] flex items-end'>
                                            {formatDate(sms.created_at, true)}
                                        </span>
                                    </div>
                                </div>
                            ))
                        }
                    </div>
                </div>
            </div>
        </>
    );
}
