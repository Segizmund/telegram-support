import { PropsWithChildren } from 'react';

export default function Guest({ children }: PropsWithChildren) {
    return (
        <>
            <div className="container mx-auto my-auto h-dvh flex justify-center items-center">
                    {children}
            </div>
        </>
    );
}
