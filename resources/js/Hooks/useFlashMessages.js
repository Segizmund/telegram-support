import { useState, useEffect } from 'react';
import { usePage } from '@inertiajs/react';

export default function useFlashMessages() {
    const { flash } = usePage().props;
    console.log(flash)
    
    const [flashType, flashMessage] = Object.entries(flash).find(([type, message]) => message !== null) || [];
    
    const [message, setMessage] = useState(null);
    const [typeMessage, setTypeMessage] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        if (flashType && flashMessage) {

            setMessage(flashMessage);
            setTypeMessage(flashType);
            setIsVisible(true);

            const hideTimer = setTimeout(() => {
                setIsVisible(false);
                
                const clearTimer = setTimeout(() => {
                    setMessage(null);
                    setTypeMessage(null);
                }, 500);

                return () => clearTimeout(clearTimer);
            }, 2000);

            return () => clearTimeout(hideTimer);
        }
    }, [flash, flashType, flashMessage]);

    return {
        Message: message,
        typeMessage: typeMessage,
        isVisible: isVisible,
    };
}