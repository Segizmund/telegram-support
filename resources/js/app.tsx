import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';

import AuthenticatedLayout from './Layouts/AuthenticatedLayout';
import GuestLayout from './Layouts/GuestLayout';

const appName = import.meta.env.VITE_APP_NAME || 'Telegram-support';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: async (name) => {
        const page = await resolvePageComponent(
            `./Pages/${name}.tsx`,
            import.meta.glob('./Pages/**/*.tsx')
        );

        const publicPages = ['Login', 'Register', 'ForgotPassword', 'ResetPassword'];

        const isPublicPage = publicPages.some(publicName => name === publicName || name.startsWith(`${publicName}/`));

        if (isPublicPage) {
            page.default.layout = (pageComponent: React.ReactNode) => (
                <GuestLayout>{pageComponent}</GuestLayout>
            );
        } else {
            page.default.layout = (pageComponent: React.ReactNode) => (
                <AuthenticatedLayout auth={page.props?.auth}>
                    {pageComponent}
                </AuthenticatedLayout>
            );
        }

        return page;
    },
    setup({ el, App, props }) {
        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        color: '#4D99FB',
    },
});