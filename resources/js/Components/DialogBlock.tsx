import { Head, usePage, Link, router } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useState, FormEvent, useRef } from 'react';
import type { PageProps } from '@/types/index';
import type { TicketWithDetails } from '@/types/ticket';
import { formatDate } from '@/Functions/FormateDate';

interface DialogBlockProps {
  ticketId: number | null;
  onMessageSent?: () => void;
  resolvedDialog?: () => void;
}

export default function DialogBlock({ticketId, onMessageSent, resolvedDialog} : DialogBlockProps){
    const [ticket, setTicket] = useState<TicketWithDetails | null>(null);
    const [loading, setLoading] = useState(false);
    const [messageText, setMessageText] = useState('');
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    const scrollToBottom = (isSmooth = true) => {
        messagesEndRef.current?.scrollIntoView({ 
            behavior: isSmooth ? "smooth" : "auto" 
        });
    };

    const fetchTicket = async () => {
            setLoading(true);
            try {
                const res = await fetch(`/api/dialogs/${ticketId}`, {
                credentials: 'include',
                });

                if (res.ok) {
                    const data: TicketWithDetails = await res.json();
                    setTicket(data);
                } else {
                    console.error('Не удалось загрузить тикет:', res.status);
                    setTicket(null);
                }
            } catch (error) {
                console.error('Ошибка при загрузке тикета:', error);
                setTicket(null);
            } finally {
                setLoading(false);
            }
        };

    useEffect(() => {
        if (!ticketId) {
            setTicket(null);
            return;
        }

        fetchTicket();
    }, [ticketId]);

    const sendMessage = async (e: FormEvent) => {
        e.preventDefault();
        if (!messageText.trim() || !ticketId) return;

        const textToSend = messageText.trim();
        setMessageText('');

        try {
            const res = await axios.post(`/api/dialogs/${ticketId}/messages`, {
                text: textToSend
            });

            if (res.status === 200 || res.status === 201) {
                const newMessage = res.data;
                if (onMessageSent) onMessageSent();
                
                setTicket(prev => {
                    if (!prev) return prev;
                    return {
                        ...prev,
                        messages: [...prev.messages, newMessage]
                    };
                });
                
            }
        } catch (error) {
            console.error('Ошибка отправки:', error);
            alert('Не удалось отправить сообщение');
        }
    };

    useEffect(() => {
        if (ticket?.messages && ticket.messages.length > 0) {
            scrollToBottom(false); 
        }
    }, [ticketId, loading]);

    useEffect(() => {
        if (ticket?.messages) {
            scrollToBottom(true);
        }
    }, [ticket?.messages?.length]);

    useEffect(() => {
        if (!ticketId) return;

        const interval = setInterval(() => {
            const silentFetch = async () => {
                try {
                    const res = await fetch(`/api/dialogs/${ticketId}`, { credentials: 'include' });
                    if (res.ok) {
                        const data: TicketWithDetails = await res.json();
                        setTicket(data);
                    }
                } catch (e) { console.error("Polling error", e); }
            };
            
            silentFetch();
        }, 5000);

        return () => clearInterval(interval);
    }, [ticketId]);

    const resolvedTicket = (id: number) => {
        if (confirm('Вы уверены, что хотите закрыть этот диалог?')) {
            router.patch(route('dialogs.updateStatus', id), {
                status: 'resolved'
            }, {
                preserveScroll: true,
                onSuccess: () => {
                    onMessageSent();
                    resolvedDialog();
                }
            });
        }
    };


    console.log(ticket);
    return (
        <>
            {
                loading ? (
                    <div className='flex justify-center items-center w-full h-full'>
                        <span className="animate-spin w-4 h-4 border-2 border-t-[#5B4FA6] border-r-transparent border-b-transparent border-l-transparent rounded-full mr-2"></span>
                        <span>...Загрузка</span>
                    </div>
                ) : (
                    <div className='overflow-hidden flex flex-col h-[350px] justify-between'>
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
                                <div>
                                    <button onClick={() => resolvedTicket(ticket.id)} className='text-[12px] text-[#5B4FA6] bg-white p-1.5 rounded-md hover:scale-105 transition duration-300 ease-linear'>
                                        Пометить тикет как закрытый
                                    </button>
                                </div>
                            </div>
                            <div className='p-5 text-[12px] flex flex-col gap-3 h-[245px] overflow-auto'>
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
                                <div ref={messagesEndRef} className='clear-both'/>
                            </div>
                        </div>
                        
                        <div className="p-2 border-t">
                            <form onSubmit={sendMessage} className="flex gap-2">
                            <input
                                type="text"
                                value={messageText}
                                onChange={(e) => setMessageText(e.target.value)}
                                placeholder="Введите сообщение..."
                                className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-[#5B4FA6]"
                                disabled={!ticketId}
                            />
                            <button
                                type="submit"
                                disabled={!messageText.trim() || !ticketId}
                                className="bg-[#5B4FA6] text-white px-4 py-2 rounded-lg text-sm hover:bg-[#4a418a] disabled:opacity-50"
                            >
                                Отправить
                            </button>
                            </form>
                        </div>
                    </div>
                )
            }
        </>
    );
}
