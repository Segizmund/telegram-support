import React from 'react';

interface flashMessage {
    typeMessage: string | null,
    Message: string | null,
    isVisible: boolean
}

export default function flashMessage({typeMessage ,Message, isVisible }: flashMessage) {

    if (!Message) {
        return null;
    }
    return (
        <div
            className={`p-5 rounded-lg absolute bg-blue-50 left-2 top-20 shadow-2xl transition-opacity duration-500 ease-in-out ${
            isVisible ? 'opacity-100' : 'opacity-0'
            }`}
        >
            <span className={`${typeMessage === 'success' ? 'text-green-500' : (typeMessage === 'warning' ? 'text-orange-500' : (typeMessage === 'error' ? 'text-red-500' : (typeMessage === 'info' ? 'text-gray-500' : '')))} font-semibold`}>{Message}</span>
        </div>
    );
};
