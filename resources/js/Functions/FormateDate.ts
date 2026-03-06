export const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);

    if (date.toDateString() === now.toDateString()) {
        return date.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
    }

    if (date.toDateString() === yesterday.toDateString()) {
        return 'Вчера';
    }

    const diffInDays = (now.getTime() - date.getTime()) / (1000 * 3600 * 24);
    if (diffInDays < 7) {
        return date.toLocaleString('ru-RU', { weekday: 'short' }).toUpperCase();
    }

    return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: 'numeric' });
};