import { Head, usePage, Link } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import type { PageProps } from '@/types/index';
import type { Ticket } from '@/types/telegram';
import { formatDate } from '@/Functions/FormateDate';
import DialogBlock from '@/Components/DialogBlock';
import FlashMessage from '@/Components/FlashMessage';
import useFlashMessages from '@/Hooks/useFlashMessages';

interface DialogsListProps {
  dialogs: Ticket[];
}
function isEqualTickets(a: Ticket[], b: Ticket[]): boolean {
  if (a.length !== b.length) {
    return false;
  }

  for (let i = 0; i < a.length; i++) {
    const ticketA = a[i];
    const ticketB = b[i];

    if (
      ticketA.id !== ticketB.id ||
      ticketA.status !== ticketB.status ||
      ticketA.chat_id !== ticketB.chat_id ||
      ticketA.created_at !== ticketB.created_at
    ) {
      return false;
    }

    const lastMsgA = ticketA.last_message;
    const lastMsgB = ticketB.last_message;

    if (
      (lastMsgA?.id ?? null) !== (lastMsgB?.id ?? null) ||
      (lastMsgA?.text ?? null) !== (lastMsgB?.text ?? null) ||
      (lastMsgA?.created_at ?? null) !== (lastMsgB?.created_at ?? null)
    ) {
      return false;
    }
  }

  return true;
}

export default function DialogsList(props: DialogsListProps) {
  console.log(props)
    const { auth } = usePage<PageProps>().props;
    const [dialogs, setDialogs] = useState<Ticket[]>(props.dialogs);
    const [activeDialog, setActiveDialog] = useState<number | null>(null);
    const [visibleDialog, setVisibleDialog] = useState<boolean>(false);
    const { Message, typeMessage, isVisible } = useFlashMessages();

    const fetchDialogs = async () => {
        try {
            const res = await fetch('/api/dialogs', {
                credentials: 'include',
            });

            if (res.ok) {
                const data: Ticket[] = await res.json();
                
                setDialogs(prevDialogs => {
                    if (!isEqualTickets(prevDialogs, data)) {
                        console.log('Данные диалогов изменились — обновляем UI');
                        return data;
                    }
                    console.log('Данные диалогов не изменились — пропускаем обновление');
                    return prevDialogs;
                });
            }
        } catch (error) {
            console.error('Ошибка при обновлении списка диалогов:', error);
        }
    };

    const resolvedDialog = () => {
        setActiveDialog(null);
        setVisibleDialog(false);
    };

    useEffect(() => {
        const interval = setInterval(() => {
            fetchDialogs();
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    function handleActiveDialog(ticketId: number)
    {
      setActiveDialog(ticketId);
      setVisibleDialog(true);
    }
    useEffect(() => {
        const handleGlobalKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setActiveDialog(null);
                setVisibleDialog(false);
            }
        };

        window.addEventListener('keydown', handleGlobalKeyDown);

        return () => {
            window.removeEventListener('keydown', handleGlobalKeyDown);
        };
    }, []);

    return (
    <>
      <Head title="Диалоги" />
      <FlashMessage
          isVisible={isVisible}
          typeMessage={typeMessage}
          Message={Message}
      />

      <div className="p-6">
        <Link href={route('dashboard')} className='text-white bg-[#5B4FA6] w-10 h-10 rounded-full flex justify-center items-center hover:scale-110 transition duration-300 ease-linear mb-3'>
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" className="bi bi-arrow-left" viewBox="0 0 16 16">
            <path fillRule="evenodd" d="M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"/>
          </svg>
        </Link>
        <h1 className="text-2xl font-bold mb-4">Все диалоги</h1>
        <p className="text-gray-600 mb-6">Всего активных диалогов: {dialogs.length}</p>
        <div className='bg-white p-5 border rounded-md grid grid-cols-[1fr_2fr] gap-5 h-[55vh]'>
            <div className='rounded-md p-5 border flex flex-col gap-3 h-[350px] overflow-y-auto'>
                {dialogs.map((ticket) => (
                    <div onClick={()=> handleActiveDialog(ticket.id)} key={ticket.id} className={`flex flex-col justify-between gap-1 rounded-md border p-2 h-[80px] shadow-sm cursor-pointer transition duration-300 ease-linear
                        hover:shadow-lg ${activeDialog === ticket.id ? 'bg-[#5B4FA6]' : ''}`}>
                        <div className='grid grid-cols-[auto_35%] gap-5'>
                            {ticket.telegram_user.username && (
                                <span className={`text-sm ${activeDialog === ticket.id ? 'text-white' : ' text-blue-600'}`}>@{ticket.telegram_user.username}</span>
                            )}
                            <span className="text-[10px] text-gray-500 bg-gray-100 px-2 py-1 rounded">
                                ID: {ticket.telegram_user.telegram_id}
                            </span>
                        </div>
                        <div className='grid grid-cols-[auto_35%] gap-5'>
                            <div>
                                <span className={`text-[12px] line-clamp-2 ${activeDialog === ticket.id ? 'text-white' : ''}`}>
                                    {ticket.last_message.text}
                                </span>
                            </div>
                            <div className='flex items-end'>
                                <span className={`text-[10px] ${activeDialog === ticket.id ? 'text-white' : ' text-gray-500'}`}>
                                    {formatDate(ticket.last_message.created_at)}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className='rounded-md border'>
              {
                visibleDialog ? (
                  <DialogBlock 
                    ticketId={activeDialog}
                    onMessageSent={fetchDialogs}
                    resolvedDialog={resolvedDialog}
                    />
                ) : (null)
              }
                
            </div>
        </div>
      </div>
    </>
  );
}