import { Link, router, usePage } from '@inertiajs/react';
import { useEffect, useState, useRef } from 'react';
import type { PageProps, User } from '@/types/index';

export default function Header()
{
    const { auth } = usePage<PageProps>().props;
    const user = auth?.user;
    const isAdmin = auth.user?.role === 'admin';
    const { url } = usePage();
        const baseMenu = [
            { id: 1, title: 'Диалоги', url: '/dialogs' },
        ];
    
        const adminMenu = [
            { id: 4, title: 'Пользователи', url: '/users' },
        ];
    
        const menu = [...baseMenu, ...(isAdmin ? adminMenu : [])];
    
        useEffect(() => {
            const handleOutsideClick = (event: MouseEvent) => {
                if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                    setIsDropdownOpen(false);
                }
            };
            document.addEventListener('mousedown', handleOutsideClick);
            return () => {
                document.removeEventListener('mousedown', handleOutsideClick);
            };
        }, [user]);
    
        function formatFullName(fullName: string) {
            if (!fullName) {
                return '';
            }
    
            const parts = fullName.split(' ');
    
            if (parts.length === 1) {
                return parts[0];
            }
    
            const lastName = parts[0];
            const firstNameInitial = parts[1] ? parts[1].charAt(0) + '.' : '';
            const middleNameInitial = parts[2] ? parts[2].charAt(0) + '' : '';
    
            return `${lastName} ${firstNameInitial}${middleNameInitial}`;
        }
        const [isDropdownOpen, setIsDropdownOpen] = useState(false);
        const dropdownRef = useRef<HTMLDivElement>(null);

    return (
        <header className={'bg-white border-b border-[#5B4FA6] shadow-[0px_3px_25px_0px_rgba(0,0,0,0.15)] py-4 mb-5'}>
            <div className={'container mx-auto px-2.5 2xl:px-0 text-[#262626] flex justify-between items-center'}>
                <div>
                    <Link href={user ? route('dashboard') : route('welcome')} className='uppercase font-bold text-2xl group flex items-center'>
                        <span className='text-[#5B4FA6] ps-2 z-10 group-hover:text-[#463980] group-hover:scale-105 transition duration-300 ease-linear'>telegram-support</span>
                    </Link>
                </div>
                <div className='flex gap-20 items-center'>
                    <nav className='flex gap-3'>
                        {menu.map(item => (
                            <Link key={item.id} href={item.url} className={`relative group h-fit font-bold text-[#5B4FA6] hover:text-[#463980] p-1 rounded-lg transition duration-300 ease-linear ${url === item.url ? 'text-[#463980] scale-110' : 'scale-100 hover:scale-110'}`}>
                                {item.title}
                                <span className={`absolute left-1/2 -translate-x-1/2 bottom-0 block h-[1px] bg-[#463980] origin-center w-full transition-transform duration-500 ease-out ${url === item.url ? 'bg-[#463980] scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
                            </Link>
                        ))}
                    </nav>
                    <div className="flex items-center gap-3 relative" ref={dropdownRef}>
                        {
                            user?.name ? (
                                <button onClick={() => setIsDropdownOpen(!isDropdownOpen)} className={`font-bold hover:bg-[#463980] rounded-lg py-2 px-4 hover:shadow-md transition duration-300 ease-linear text-white bg-[#5B4FA6] relative ${isDropdownOpen ? 'hover:bg-[#463980] scale-110' : 'scale-100 hover:scale-110'}`}>
                                    {user?.name}
                                </button>
                            ) : (
                                <Link href={route('login')} className={`font-bold text-white bg-[#5B4FA6] rounded-lg py-2 px-4 shadow-md transition duration-300 ease-linear relative ${isDropdownOpen ? 'bg-[#5B4FA6] scale-110' : 'scale-100 hover:scale-110'}`}>
                                    Вход
                                </Link>
                            )
                        }
                        
                        {isDropdownOpen && (
                            <div className="absolute right-0 top-full mt-2 min-w-fit w-full bg-[#FAFAFA] border border-[#CFCFCF] rounded-lg shadow-lg py-1 z-10">
                                <Link href={route('profile.index')} className="flex items-center gap-2 px-4 py-2 hover:text-[#06923E] group transition duration-300 ease-linear" onClick={() => setIsDropdownOpen(false)}>
                                    Профиль
                                    <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15 19V17C15 15.9391 14.5786 14.9217 13.8284 14.1716C13.0783 13.4214 12.0609 13 11 13H5C3.93913 13 2.92172 13.4214 2.17157 14.1716C1.42143 14.9217 1 15.9391 1 17V19" className='stroke-[#262626] group-hover:stroke-[#06923E] transition duration-300 ease-linear' stroke-width="1.5" strokeLinecap="round" stroke-linejoin="round"/>
                                        <path d="M8 9C10.2091 9 12 7.20914 12 5C12 2.79086 10.2091 1 8 1C5.79086 1 4 2.79086 4 5C4 7.20914 5.79086 9 8 9Z" className='stroke-[#262626] group-hover:stroke-[#06923E] transition duration-300 ease-linear' stroke-width="1.5" strokeLinecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </Link>
                                <Link href={route('logout')} method="post" as="button" className="flex items-center gap-3 w-full text-left px-4 py-2 text-[#262626] hover:text-[#06923E] group transition duration-300 ease-linear" onClick={() => setIsDropdownOpen(false)}>
                                    Выйти
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M14 15L19 10L14 5" className='stroke-[#262626] group-hover:stroke-[#06923E] transition duration-300 ease-linear' stroke-width="1.5" strokeLinecap="round" stroke-linejoin="round"/>
                                        <path d="M19 10H7" className='stroke-[#262626] group-hover:stroke-[#06923E] transition duration-300 ease-linear' stroke-width="1.5" strokeLinecap="round" stroke-linejoin="round"/>
                                        <path d="M7 19H3C2.46957 19 1.96086 18.7893 1.58579 18.4142C1.21071 18.0391 1 17.5304 1 17V3C1 2.46957 1.21071 1.96086 1.58579 1.58579C1.96086 1.21071 2.46957 1 3 1H7" className='stroke-[#262626] group-hover:stroke-[#06923E] transition duration-300 ease-linear' stroke-width="1.5" strokeLinecap="round" stroke-linejoin="round"/>
                                    </svg>
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}
